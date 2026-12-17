import type { Trail } from "#lib/types/placemark-types.js";
import { TrailMongoose } from "./trail.js";

export const trailStore = {
  async find(): Promise<Trail[]> {
    const trails = await TrailMongoose.find().lean();
    return trails;
  },

  async findOne(id: string): Promise<Trail | null> {
    if (id) {
      const trail = await TrailMongoose.findOne({ _id: id }).lean();
      return trail;
    }
    return null;
  },

  async add(trail: Trail): Promise<Trail | null> {
    const newTrail = new TrailMongoose(trail);
    const trailObj = await newTrail.save();
    return trailObj;
  },

  async update(id: string, trail: Trail): Promise<Trail | null> {
    if (id) {
      const updatedTrail = await TrailMongoose.findOneAndUpdate({ _id: id }, trail, {
        new: true
      }).lean();
      return updatedTrail;
    }
    return null;
  },

  async deleteOne(id: string): Promise<boolean> {
    try {
      const result = await TrailMongoose.deleteOne({ _id: id });
      return result.deletedCount === 1;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async delete() {
    await TrailMongoose.deleteMany({});
  }
};
