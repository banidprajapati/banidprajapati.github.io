import { getCollection } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

// Each project's drawing is src/art/<file name of the project>.svg
const drawings = import.meta.glob<{ default: any }>('./art/*.svg', { eager: true });

export function getArt(id: string) {
  const art = drawings[`./art/${id}.svg`];
  if (!art) throw new Error(`Missing drawing: src/art/${id}.svg`);
  return art.default;
}
