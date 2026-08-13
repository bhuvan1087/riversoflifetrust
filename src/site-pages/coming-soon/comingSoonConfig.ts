import homePage from "@/site-pages/home/home.json";

type ComingSoonConfig = {
  eyebrow: string;
  title: string;
};

export function getComingSoonConfig(href: string): ComingSoonConfig | null {
  const item = homePage.header.navigation.find((navItem) => navItem.href === href);

  if (!item || !("comingSoon" in item) || !item.comingSoon) {
    return null;
  }

  return {
    eyebrow: item.label,
    title: item.comingSoon.title
  };
}
