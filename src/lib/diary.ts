import type { CollectionEntry } from "astro:content";

/** Dev diary post types, in filter order. Each one is also a tag on its posts. */
export const diaryTypes = [
  { type: "video", label: "Video", plural: "Videos", icon: "carbon:video" },
  { type: "announcement", label: "Announcement", plural: "Announcements", icon: "carbon:bullhorn" },
  { type: "log", label: "Log", plural: "Logs", icon: "carbon:notebook" },
] as const;

/**
 * A post's type: its `type` frontmatter if set, otherwise a post with a
 * YouTube link is a video, one tagged "Meta" (site news) is an announcement,
 * and anything else is a log.
 */
export const diaryType = ({ data }: CollectionEntry<"diary">) => {
  const type =
    data.type ??
    (data.links.some(({ url }) => /youtu\.?be/.test(url)) ? "video" : data.tech.includes("Meta") ? "announcement" : "log");
  return diaryTypes.find((t) => t.type === type)!;
};

/** The post's tags, led by its type. */
export const diaryTags = (post: CollectionEntry<"diary">) => [
  ...new Set([diaryType(post).label as string, ...post.data.tech]),
];
