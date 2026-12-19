import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    title: "Showgraphy",
    description: "A movie and television tracking application for recording viewing progress, organizing collections, sharing lists and exploring ratings and viewing statistics.",
    technologies: ["TypeScript", "MongoDB", "Express.js", "React", "Node.js"],
    thumbnail: null,
    visual: "showgraphy",
    liveUrl: "https://www.showgraphy.com",
    githubUrl: "https://github.com/Nimsco/showgraphy",
  },
  {
    title: "NeForum",
    description: "A discussion forum designed for Nepali users, with anonymous public participation, posts, comments, replies and reactions.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    thumbnail: null,
    visual: "neforum",
    liveUrl: "https://neforum-frontend.vercel.app",
    githubUrl: "https://github.com/Nimsco/neforum",
  },
] as const;
