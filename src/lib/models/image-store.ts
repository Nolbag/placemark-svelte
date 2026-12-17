import { v2 as cloudinary } from "cloudinary";
import { cloudinary_key, cloudinary_name, cloudinary_secret } from "$app/env/private";

cloudinary.config({
  cloud_name: cloudinary_name,
  api_key: cloudinary_key,
  api_secret: cloudinary_secret
});

export const imageStore = {
  async uploadImage(image: Buffer): Promise<{ url: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream((error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Image upload failed"));
          return;
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id
        });
      });

      uploadStream.end(image);
    });
  },

  async deleteImage(publicId: string): Promise<boolean> {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === "ok";
  }
};
