import { getRandomPhoto } from "@/api/unsplash";
import type { RandomPhoto } from "@/types/unsplash";
import { getLocalStorage, setLocalStorage } from "@/utils/common";
import { useQuery } from "@tanstack/react-query";

export default function useRandomPhoto() {
  const { data = { imgUrl: "", alt: "" }, isFetching } = useQuery({
    queryKey: ["getRandomPhoto"],
    queryFn: async () => {
      const existPhoto: RandomPhoto = getLocalStorage("photo");

      if (existPhoto) return existPhoto;

      const photo = await getRandomPhoto();

      setLocalStorage("photo", photo);

      return photo;
    },
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  });

  return {
    data,
    isFetching,
  };
}
