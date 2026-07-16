// Product categories showcased on the home page.
// Icons are the original brand category art, re-used here.
import iconPassenger from "../../assets/pic/categories/cat-passenger.png";
import iconUhp from "../../assets/pic/categories/cat-uhp.png";
import iconSuv from "../../assets/pic/categories/cat-suv.png";
import iconCuv from "../../assets/pic/categories/cat-cuv.png";
import iconLtr from "../../assets/pic/categories/cat-ltr.png";
import iconWinter from "../../assets/pic/categories/cat-winter.png";

export const CATEGORIES = [
  {
    id: "pcr",
    name: "Passenger",
    short: "PCR",
    image: iconPassenger,
    description: "Comfortable, quiet, long-wearing radials for everyday driving.",
  },
  {
    id: "uhp",
    name: "Ultra High Performance",
    short: "UHP",
    image: iconUhp,
    description: "Responsive handling and grip for performance vehicles.",
  },
  {
    id: "suv",
    name: "SUV",
    short: "SUV",
    image: iconSuv,
    description: "Stable, durable fitments built for larger vehicles.",
  },
  {
    id: "cuv",
    name: "CUV / 4x4",
    short: "CUV",
    image: iconCuv,
    description: "Highway-tuned crossover tires for a smooth, quiet ride.",
  },
  {
    id: "ltr",
    name: "Light Truck",
    short: "LT",
    image: iconLtr,
    description: "Steel-belted strength for work, tow and all-terrain use.",
  },
  {
    id: "winter",
    name: "Winter",
    short: "Winter",
    image: iconWinter,
    description: "Cold-weather compounds engineered for snow and ice.",
  },
];
