import { formatDate, getExcerpt, getPostSlug, getPublishedPosts, stripMarkdown } from '../utils/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    url: `/posts/${getPostSlug(post)}/`,
    date: formatDate(post.data.date),
    categories: post.data.categories,
    tags: post.data.tags,
    excerpt: getExcerpt(post, 90),
    content: stripMarkdown(post.body ?? ''),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
