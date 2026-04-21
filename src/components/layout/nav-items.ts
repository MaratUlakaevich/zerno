export type NavKey =
  | "home"
  | "museum"
  | "restaurant"
  | "workshops"
  | "conference"
  | "events"
  | "about"
  | "contacts";

export const navItems: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "museum", href: "/museum" },
  { key: "restaurant", href: "/restaurant" },
  { key: "workshops", href: "/workshops" },
  { key: "conference", href: "/conference" },
  { key: "events", href: "/events" },
  { key: "about", href: "/about" },
  { key: "contacts", href: "/contacts" },
];
