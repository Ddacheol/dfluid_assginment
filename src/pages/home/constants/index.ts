import Profile1 from "@/assets/image/profile-1.png";
import Profile2 from "@/assets/image/profile-2.png";
import Profile3 from "@/assets/image/profile-3.png";
import CardPisa from "@/assets/image/card-pisa.png";
import CardSagrada from "@/assets/image/card-sagrada-familia.png";
import CardFallingWater from "@/assets/image/card-fallingwater.png";
import CardSaint from "@/assets/image/card-saint-basils.png";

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

export const PLACE_LIST = [
  {
    id: 1,
    continent: "Europe",
    region: "Italy, Pica",
    year: 1173,
    imgUrl: CardPisa,
    description: `The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in the Pisa's Cathedral Square (Piazza del Duomo), which includes the cathedral and Pisa Baptistry.`,
  },
  {
    id: 2,
    continent: "Europe",
    region: "Spain, Sagrada Família",
    year: 1882,
    imgUrl: CardSagrada,
    description: `The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), in 2005 his work on Sagrada Família was added to an existing (1984) UNESCO World Heritage Site, "Works of Antoni Gaudí". On 7 November 2010, Pope Benedict XVI consecrated the church and proclaimed it a minor basilica.`,
  },
  {
    id: 3,
    continent: "America",
    region: "US, Fallingwater",
    year: 1935,
    imgUrl: CardFallingWater,
    description: `Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river. The house was designed to serve as a weekend retreat for Liliane and Edgar J. Kaufmann, the owner of Pittsburgh's Kaufmann's Department Store.`,
  },
  {
    id: 4,
    continent: "Europe",
    region: "Russia, Saint Basil's Cathedral",
    year: 1555,
    imgUrl: CardSaint,
    description: `The Cathedral of Vasily the Blessed (Russian: Собор Василия Блаженного, romanized: Sobor Vasiliya Blazhennogo), known in English as Saint Basil's Cathedral, is an Orthodox church in Red Square of Moscow, and is one of the most popular cultural symbols of Russia.`,
  },
];

export const CONTINENTS = [
  "All",
  "Asia",
  "Europe",
  "America",
  "Oceania",
] as const;
export const YEARS = [1000, 1300, 1700, 2000] as const;

export type Continent = (typeof CONTINENTS)[number];
export type Year = (typeof YEARS)[number];
export type YearRange = [Year, Year];
