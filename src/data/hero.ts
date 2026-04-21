export type HeroSlide = {
  id: number;
  image: string;
  href: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: 0,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2400&q=80",
    href: "/about",
  },
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=80",
    href: "/restaurant",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=80",
    href: "/museum",
  },
];
