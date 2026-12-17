import type { Trail } from "#lib/types/placemark-types.js";
import mongoose, { Model } from "mongoose";

const trailSchema = new mongoose.Schema<Trail>({
  name: String,
  img: [
    {
      _id: false,
      url: String,
      publicId: String
    }
  ],
  category: String,
  format: String,
  difficulty: String,
  location: String,
  latitude: Number,
  longitude: Number,
  distance: Number,
  duration: Number,
  userid: String
});

let TrailMongoose: Model<Trail>;
try {
  TrailMongoose = mongoose.model<Trail>("Trail");
} catch {
  TrailMongoose = mongoose.model<Trail>("Trail", trailSchema);
}

export { TrailMongoose };
