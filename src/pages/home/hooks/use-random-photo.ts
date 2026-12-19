import { getRandomPhoto } from "@/api/unsplash";
import type { RandomPhoto } from "@/types/unsplash";
import { getLocalStorage, setLocalStorage } from "@/utils/common";
import { useQuery } from "@tanstack/react-query";

export default function useRandomPhoto() {
  const {
    data = { imgUrl: "", alt: "" },
    isFetched,
    isError,
  } = useQuery({
    queryKey: ["getRandomPhoto"],
    queryFn: async () => {
      // await new Promise((resolve) => setTimeout(resolve, 2000));

      // return {
      //   imgUrl: "",
      //   alt: "test",
      // };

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
    isFetched,
    isError,
  };
}
