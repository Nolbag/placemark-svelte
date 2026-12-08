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

export type TrailCategory = (typeof trailCategories)[number];

export interface Trail {
  _id?: string;
  name: string;
  img?: string;
  category: TrailCategory;
  format: string;
  difficulty: string;
  location: string;
  latitude: number;
  longitude: number;
  distance: number;
  duration: number;
  userid?: string;
}
