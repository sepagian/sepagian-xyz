import { createContentLoader } from "vitepress";

export interface WritingPost {
  url: string;
  title: string;
  description?: string;
  date?: string;
}

export default createContentLoader("writing/*.md", {
  transform(data): WritingPost[] {
    return data
      .map(({ url, frontmatter }) => ({
        url,
        title: String(frontmatter.title ?? ""),
        description:
          typeof frontmatter.description === "string"
            ? frontmatter.description
            : undefined,
        date:
          typeof frontmatter.date === "string" ? frontmatter.date : undefined,
      }))
      .toSorted((a, b) => +new Date(b.date ?? 0) - +new Date(a.date ?? 0));
  },
});
