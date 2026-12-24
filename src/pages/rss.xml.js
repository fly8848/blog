import rss from "@astrojs/rss";
import { SITE } from "@consts";
import { href } from "@lib/url";
import { getCollection } from "astro:content";

export async function GET(context) {
  const blog = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: SITE.TITLE,
    description: SITE.DESCRIPTION,
    site: context.site,
    items: blog.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      pubDate: item.data.date,
      link: href(`/posts/${item.id}/`),
    })),
  });
}
