import { createContentLoader } from "vitepress";

export interface Project {
  url: string;
  title: string;
  image?: string;
  sort?: number;
}

export default createContentLoader("project/*.md", {
  transform(data): Project[] {
    return data
      .filter(({ frontmatter }) => frontmatter.published === true)
      .map(({ url, frontmatter }) => ({
        url,
        title: String(frontmatter.title ?? ""),
        image:
          typeof frontmatter.image === "string" ? frontmatter.image : undefined,
        sort:
          typeof frontmatter.sort === "number" ? frontmatter.sort : undefined,
      }))
      .toSorted((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
  },
});
