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

export interface Trail {
  _id: string;
  name: string;
  category: string;
  format: string;
  difficulty: string;
  location: string;
  latitude: number;
  longitude: number;
  distance: number;
  duration: number;
  userid?: string;
}
