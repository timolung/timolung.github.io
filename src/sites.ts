// Edit this list to add / remove / reorder cards. The nav bar and
// the card grid are both driven by this array.
//
// `image` is a path under /sites/. Drop files into public/sites/
// named like the slug (e.g. public/sites/chinese.svg).
// For placeholders, use "<slug>-placeholder.png" and the grid will
// render a neutral tile with the title initial.

export type SiteLink = {
  slug: string;
  title: string;
  description: string;
  href: string;
  image?: string; // optional — falls back to a placeholder tile
  imageFit?: "cover" | "contain"; // default cover
  imagePosition?: string; // CSS object-position, default "center"
};

export const sites: SiteLink[] = [
  {
    slug: "chinese",
    title: "HSK Chinese",
    description: "Learning to not bring shame to my ancestors",
    href: "https://timolung.github.io/chinese/",
    image: "/sites/chinese.svg",
    imageFit: "contain",
  },
  {
    slug: "cdramas",
    title: "cdramas",
    description: "Personal cdrama watch queue with click-to-define subtitles.",
    href: "https://timolung.github.io/cdramas/",
    image: "/sites/cdramas.jpg",
    imagePosition: "center 25%",
  },
  {
    slug: "baby-calendar",
    title: "Baby Calendar",
    description: "Walnut's monthly calendar.",
    href: "https://timolung.github.io/baby-calendar/",
    image: "/sites/baby-calendar.jpg",
    imagePosition: "center 20%",
  },
  {
    slug: "shayandtimo",
    title: "Shay & Timo",
    description: "Wedding website. Two lungs, one heart.",
    href: "https://timolung.github.io/shayandtimo/",
    image: "/sites/wedding.jpg",
  },
];
