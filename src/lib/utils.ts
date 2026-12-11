import { getCollection } from "astro:content";

export function formatDate(date: Date) {
  return date.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export async function getProjetos() {
  const projetos = await getCollection('projetos', ({ data }) => import.meta.env.DEV || data.featured)
  return projetos.sort((a, b) => b.data.order - a.data.order);
}