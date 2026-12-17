import type { RandomPhoto } from "@/types/unsplash";
import axios from "axios";

export const getRandomPhoto = async () => {
  const { data } = await axios.get<RandomPhoto>("/api/unsplash");

  return data;
};
