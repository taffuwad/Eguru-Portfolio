import realEstate from "../assets/display-ui-images/01-forma-estate-aesthetic-3x4.avif";
import apartment from "../assets/display-ui-images/03-zolt-arena-aesthetic-3x4.avif";
import barber from "../assets/display-ui-images/04-crisp-barber-aesthetic-3x4.avif";
import gym from "../assets/display-ui-images/02-south-oscer-aesthetic-3x4.avif";
import houseCleaning from "../assets/display-ui-images/05-x-cleaner-aesthetic-3x4.avif";
import shop from "../assets/display-ui-images/06-maison-cleo-aesthetic-3x4.avif";
import badminton from "../assets/display-ui-images/07-baseline-tennis-aesthetic-3x4.avif";
import restaurant from "../assets/display-ui-images/08-qissa-restaurant-aesthetic-3x4.avif";

export const pageflipPages = [
  {
    id: "real-estate",
    frontImage: realEstate,
    backImage: apartment,
    frontTitle: "Forma Estate",
    frontSubtitle: "Real estate, made welcoming",
    frontBadge: "01 / 08",
    backTitle: "Zolt Apartment",
    backSubtitle: "A considered place to land",
    backBadge: "02 / 08",
  },
  {
    id: "barber-gym",
    frontImage: barber,
    backImage: gym,
    frontTitle: "Crisp Style",
    frontSubtitle: "A sharper kind of first impression",
    frontBadge: "03 / 08",
    backTitle: "Built for Strength",
    backSubtitle: "A focused fitness experience",
    backBadge: "04 / 08",
  },
  {
    id: "home-shop",
    frontImage: houseCleaning,
    backImage: shop,
    frontTitle: "X Cleaner",
    frontSubtitle: "A fresh take on home care",
    frontBadge: "05 / 08",
    backTitle: "Maison Clo",
    backSubtitle: "A quieter, more personal shop",
    backBadge: "06 / 08",
  },
  {
    id: "sport-restaurant",
    frontImage: badminton,
    backImage: restaurant,
    frontTitle: "Tennis Hub",
    frontSubtitle: "Made for the next match",
    frontBadge: "07 / 08",
    backTitle: "Qissa Restaurant",
    backSubtitle: "An invitation to stay awhile",
    backBadge: "08 / 08",
  },
];
