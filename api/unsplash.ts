import type { VercelRequest, VercelResponse } from "@vercel/node";
import axios from "axios";
import type { RandomPhoto, UnsplashPhoto } from "../src/types/unsplash.ts";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET")
    return res.status(405).json({
      message: "잘못된 요청 방식입니다.",
    });

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey)
    return res.status(500).json({
      message: "API Key가 설정되지 않았습니다.",
    });

  try {
    const { data } = await axios.get<UnsplashPhoto>(
      "https://api.unsplash.com/photos/random",
      {
        headers: { Authorization: `Client-ID ${accessKey}` },
        params: { orientation: "landscape" },
      },
    );

    const photo: RandomPhoto = {
      imgUrl: data.urls.regular,
      alt: data.alt_description ?? "",
    };

    return res.json(photo);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      const { status, data } = error.response;

      return res.status(status).json(data);
    }

    return res.status(500).end();
  }
}
