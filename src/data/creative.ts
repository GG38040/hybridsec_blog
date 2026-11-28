export const publicationUrl = 'https://hybridsecblog.substack.com/';
export const notesUrl = 'https://substack.com/@hybridsecblog/notes';
export const feedUrl = new URL('feed', publicationUrl).href;

export interface CreativePost {
  title: string;
  description: string;
  url: string;
  date?: string;
  image?: string;
  imageAlt?: string;
}
// Add verified individual Notes or featured post permalinks, newest first.
export const curatedPosts: CreativePost[] = [];
export const series = [
  { id: 'fiction', label: 'Speculative fiction', title: 'Science Fiction & Speculative Futures', description: 'Possible futures, unfamiliar worlds and the human questions raised by emerging science and technology.' },
  { id: 'satire', label: 'Political satire', title: 'The Global Hutt Cartel', description: 'An illustrated satire about geopolitical power, kleptocracy and authoritarianism, told through fictional characters.' },
  { id: 'visual', label: 'Visual storytelling', title: 'Visual Stories & Editorial Cartoons', description: 'Ideas explored through images, humor and imagination.' }
] as const;
