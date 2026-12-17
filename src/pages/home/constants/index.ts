import Profile1 from "@/assets/image/profile-1.png";
import Profile2 from "@/assets/image/profile-2.png";
import Profile3 from "@/assets/image/profile-3.png";

export const EMAIL_REGEX =
  /^[a-zA-Z0-9+]+(?:\.[a-zA-Z0-9+]+)*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const PROFILE_LIST = [
  {
    id: 1,
    imgUrl: Profile1,
    title: "Sed ut perspiciatis",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.",
    linkUrl: "https://www.dfluid.kr",
  },
  {
    id: 2,
    imgUrl: Profile2,
    title: "Lorem ipsum dolor",
    description:
      "Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.",
    linkUrl: "https://www.dfluid.kr",
  },
  {
    id: 3,
    imgUrl: Profile3,
    title: "Nemo enim ipsam",
    description:
      "Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.",
    linkUrl: "https://www.dfluid.kr",
  },
];
