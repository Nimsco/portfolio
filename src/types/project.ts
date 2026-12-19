export type Project = {
  title: string;
  description: string | null;
  technologies: readonly string[];
  highlights: readonly string[];
  thumbnail: string | null;
  visual: "showgraphy" | "neforum";
  liveUrl: string | null;
  githubUrl: string | null;
};
