import axios from "axios";
import type { Session, User, Trail } from "#lib/types/placemark-types.js";
import { currentTrails, loggedInUser } from "#lib/runes.svelte.js";

export const placemarkService = {
  baseUrl: "http://localhost:3000",

  async signup(user: User): Promise<boolean> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/users`, user);
      return response.status === 201;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async login(email: string, password: string): Promise<Session | null> {
    try {
      const response = await axios.post(`${this.baseUrl}/api/users/authenticate`, {
        email,
        password
      });
      if (response.data.success) {
        axios.defaults.headers.common["Authorization"] = "Bearer " + response.data.token;
        const session: Session = {
          name: response.data.name,
          token: response.data.token,
          _id: response.data._id
        };
        this.saveSession(session, email);
        await this.refreshTrails();
        return session;
      }
      return null;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  saveSession(session: Session, email: string) {
    loggedInUser.email = email;
    loggedInUser.name = session.name;
    loggedInUser.token = session.token;
    loggedInUser._id = session._id;
    localStorage.placemark = JSON.stringify(loggedInUser);
  },

  async restoreSession() {
    const savedLoggedInUser = localStorage.placemark;
    if (savedLoggedInUser) {
      const session = JSON.parse(savedLoggedInUser);
      loggedInUser.email = session.email;
      loggedInUser.name = session.name;
      loggedInUser.token = session.token;
      loggedInUser._id = session._id;
    }
    await this.refreshTrails();
  },

  clearSession() {
    loggedInUser.email = "";
    loggedInUser.name = "";
    loggedInUser.token = "";
    loggedInUser._id = "";
    currentTrails.trails = [];
    localStorage.removeItem("placemark");
  },

  async getTrails(token: string): Promise<Trail[]> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.get(`${this.baseUrl}/api/trails`);
      return response.data;
    } catch (error) {
      console.log(error);
      return [];
    }
  },

  async getTrail(id: string, token: string): Promise<Trail | null> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.get(`${this.baseUrl}/api/trails/${id}`);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async createTrail(trail: Trail, token: string): Promise<boolean> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;

      const response = await axios.post(`${this.baseUrl}/api/trails`, trail);

      await this.refreshTrails();
      return response.status === 201;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async updateTrail(id: string, trail: Trail, token: string): Promise<boolean> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.put(`${this.baseUrl}/api/trails/${id}`, trail);
      await this.refreshTrails();
      return response.status === 200;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async deleteTrail(id: string, token: string): Promise<boolean> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;
      const response = await axios.delete(`${this.baseUrl}/api/trails/${id}`);
      await this.refreshTrails();
      return response.status === 204;
    } catch (error) {
      console.log(error);
      return false;
    }
  },

  async refreshTrails() {
    if (loggedInUser.token) {
      currentTrails.trails = await this.getTrails(loggedInUser.token);
    }
  },

  async uploadTrailImage(id: string, image: File, token: string): Promise<Trail | null> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;

      const formData = new FormData();
      formData.append("imagefile", image);

      const response = await axios.post(`${this.baseUrl}/api/trails/${id}/image`, formData);

      await this.refreshTrails();
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },

  async deleteTrailImage(id: string, publicId: string, token: string): Promise<boolean> {
    try {
      axios.defaults.headers.common["Authorization"] = "Bearer " + token;

      const response = await axios.delete(`${this.baseUrl}/api/trails/${id}/image`, {
        params: { publicId }
      });

      await this.refreshTrails();
      return response.status === 204;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
};
