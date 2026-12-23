/** Global site identity + social links. */
export const site = {
  name: "Libo Dev",
  alias: "Libo Dev", // game-dev handle
  tagline: {
    ai: "AI engineer & cognitive systems student",
    games: "Game dev and content creator",
  },
  location: "Vancouver, BC",
  email: "general@libo.dev",
  socials: {
    github: "https://github.com/maxlbchung",
    githubOrg: "https://github.com/Reodite",
    itch: "https://libodev.itch.io/",
    youtube: "https://www.youtube.com/@LiboDev",
    playstore: "https://play.google.com/store/apps/details?id=dev.libo.BlindArcade",
  },
};

/**
 * Site navigation. `aliases` are other URL sections that belong to an item,
 * so its nav link stays highlighted there.
 */
export const nav: { path: string; label: string; aliases?: string[] }[] = [
  { path: "/", label: "Home", aliases: ["/ai", "/game"] },
  { path: "/projects", label: "Projects", aliases: ["/games", "/jams"] },
  { path: "/experience", label: "Experience" },
  { path: "/dev-diary", label: "Dev Diary" },
  { path: "/videos", label: "Videos" },
];
