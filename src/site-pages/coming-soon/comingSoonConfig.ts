import homePage from "@/site-pages/home/home.json";

type ComingSoonConfig = {
  eyebrow: string;
  title: string;
};

type NavigationItem = {
  label: string;
  href: string;
  comingSoon?: {
    title: string;
  };
};

export function getComingSoonConfig(href: string): ComingSoonConfig | null {
  const navigation = homePage.header.navigation as NavigationItem[];
  const item = navigation.find((navItem) => navItem.href === href);

  if (!item?.comingSoon) {
    return null;
  }

  return {
    eyebrow: item.label,
    title: item.comingSoon.title
  };
}
