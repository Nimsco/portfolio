import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    title: "Showgraphy",
    description: "A movie and television tracking application for recording viewing progress, organizing collections, sharing lists and exploring ratings and viewing statistics.",
    technologies: ["TypeScript", "MongoDB", "Express.js", "React", "Node.js"],
    highlights: ["Record movie and television viewing progress", "Organize collections and share lists", "Explore ratings and viewing statistics"],
    thumbnail: null,
    visual: "showgraphy",
    liveUrl: "https://www.showgraphy.com",
    githubUrl: "https://github.com/Nimsco/showgraphy",
  },
  {
    title: "NeForum",
    description: "A discussion forum designed for Nepali users, with anonymous public participation, posts, comments, replies and reactions.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    highlights: ["Participate anonymously in public discussions", "Publish posts and respond with comments and replies", "React to discussions"],
    thumbnail: null,
    visual: "neforum",
    liveUrl: "https://neforum-frontend.vercel.app",
    githubUrl: "https://github.com/Nimsco/neforum",
  },
] as const;
