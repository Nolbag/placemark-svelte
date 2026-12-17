export interface Session {
  name: string;
  _id: string;
  token: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  _id?: string;
}

export const trailCategories = [
  "Woodland/Forest",
  "Hill/Mountain",
  "Lakeside/Riverside",
  "Bog/Moorland",
  "Countryside/Farmland",
  "Urban/Park",
  "Mixed/Other"
] as const;

export interface TrailImage {
  url: string;
  publicId: string;
}

export type TrailCategory = (typeof trailCategories)[number];

export interface Trail {
  _id?: string;
  name: string;
  img?: TrailImage[];
  category: TrailCategory;
  format: string;
  difficulty: TrailDifficulty;
  location: string;
  latitude: number;
  longitude: number;
  distance: number;
  duration: number;
  userid?: string;
}

export const trailDifficulties = ["Easy", "Moderate", "Challenging"] as const;

export type TrailDifficulty = (typeof trailDifficulties)[number];
