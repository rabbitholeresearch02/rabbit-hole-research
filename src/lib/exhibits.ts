import { getCollection, type CollectionEntry } from 'astro:content';

export type Exhibit = CollectionEntry<'exhibits'>;

export async function allExhibits(): Promise<Exhibit[]> {
  const items = await getCollection('exhibits');
  return items.sort((a, b) => b.data.number.localeCompare(a.data.number, undefined, { numeric: true }));
}

export function slugOf(e: Exhibit): string {
  return e.id.replace(/\.md$/, '').split('/').pop() ?? e.id;
}
