import axios from "axios";

export const api = axios.create({
  baseURL: "https://word-api-pied.vercel.app/",
});