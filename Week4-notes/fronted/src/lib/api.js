import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const client = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Notes Endpoints — use '/notes' (not '/api/notes') because baseURL already contains /api
export const NotesAPI = {
  list: async (userId) => {
    const res = await client.get(`/notes`, {
      params: userId ? { userId } : {}
    });
    return res.data;
  },

  create: async (payload) => {
    const res = await client.post(`/notes`, payload);
    return res.data;
  },

  update: async (id, payload) => {
    const res = await client.put(`/notes/${id}`, payload);
    return res.data;
  },

  remove: async (id) => {
    const res = await client.delete(`/notes/${id}`);
    return res.data;
  },
};