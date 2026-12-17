import { imageStore } from "#lib/models/image-store.js";
import { trailStore } from "#lib/models/mongo/trail-mongo-store.js";
import { userStore } from "#lib/models/mongo/user-store.js";
import type { Session, Trail, User } from "#lib/types/placemark-types.js";

export const placemarkService = {
  async signup(user: User): Promise<boolean> {
    try {
      const newUser = await userStore.add(user);
      return !!newUser;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async login(email: string, password: string): Promise<Session | null> {
    try {
      const user = await userStore.findBy(email);

      if (user && user.password === password) {
        return {
          name: `${user.firstName} ${user.lastName}`,
          token: user._id!.toString(),
          _id: user._id!.toString()
        };
      }

      return null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async getTrails(): Promise<Trail[]> {
    try {
      const trails = await trailStore.find();
      return JSON.parse(JSON.stringify(trails));
    } catch (error) {
      console.log(error);
      return [];
    }
  },

  async getTrail(id: string): Promise<Trail | null> {
    try {
      const trail = await trailStore.findOne(id);
      return trail ? JSON.parse(JSON.stringify(trail)) : null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async createTrail(trail: Trail): Promise<boolean> {
    try {
      const newTrail = await trailStore.add(trail);
      return !!newTrail;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async updateTrail(id: string, trail: Trail): Promise<boolean> {
    try {
      const updatedTrail = await trailStore.update(id, trail);
      return !!updatedTrail;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async deleteTrail(id: string): Promise<boolean> {
    try {
      return await trailStore.deleteOne(id);
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async uploadTrailImage(id: string, image: File): Promise<Trail | null> {
    try {
      const trail = await trailStore.findOne(id);

      if (!trail) return null;

      const uploadedImage = await imageStore.uploadImage(Buffer.from(await image.arrayBuffer()));

      const trailData = { ...trail };
      delete trailData._id;
      const updatedTrail = await trailStore.update(id, {
        ...trailData,
        img: [...(trail.img ?? []), uploadedImage]
      });

      return updatedTrail ? JSON.parse(JSON.stringify(updatedTrail)) : null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async deleteTrailImage(id: string, publicId: string): Promise<boolean> {
    try {
      const trail = await trailStore.findOne(id);

      if (!trail || !trail.img?.some((image) => image.publicId === publicId)) {
        return false;
      }

      if (!(await imageStore.deleteImage(publicId))) {
        return false;
      }

      const trailData = { ...trail };
      delete trailData._id;
      const updatedTrail = await trailStore.update(id, {
        ...trailData,
        img: trail.img.filter((image) => image.publicId !== publicId)
      });

      return !!updatedTrail;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
};
