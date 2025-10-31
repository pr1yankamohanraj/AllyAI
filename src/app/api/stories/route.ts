import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';

export type Comment = {
  id: string;
  text: string;
  replies: Comment[];
};

export type Story = {
  id: string;
  title: string;
  content: string;
  likes: number;
  dislikes: number;
  hashtags: string[];
  comments: Comment[];
  pseudonym: string;
};

const STORIES_FILE = path.resolve(process.cwd(), 'stories.json');

async function readStories(): Promise<Story[]> {
  try {
    return await fs.readJson(STORIES_FILE);
  } catch {
    return [];
  }
}

async function writeStories(stories: Story[]) {
  await fs.writeJson(STORIES_FILE, stories, { spaces: 2 });
}

const BAD_WORDS = [
  'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'cunt', 'dick', 'pussy', 'nigger', 'fag', 'slut', 'whore',
  'hate', 'kill', 'die', 'stupid', 'idiot', 'dumb', 'retard', 'moron', 'harass', 'bully', 'rape', 'abuse',
  // Add more as needed
];
function containsBadWords(text: string) {
  const lower = text.toLowerCase();
  return BAD_WORDS.some(word => lower.includes(word));
}

export async function GET() {
  const stories = await readStories();
  return NextResponse.json(stories);
}

export async function POST(req: Request) {
  const { title, content, hashtags, pseudonym } = await req.json();
  if (!title || typeof title !== 'string' || !title.trim()) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }
  if (!content || typeof content !== 'string' || !content.trim()) {
    return NextResponse.json({ error: 'Content is required' }, { status: 400 });
  }
  if (containsBadWords(title) || containsBadWords(content)) {
    return NextResponse.json({ error: 'Inappropriate language or harassment is not allowed.' }, { status: 400 });
  }
  const stories = await readStories();
  const newStory: Story = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    title: title.trim(),
    content,
    likes: 0,
    dislikes: 0,
    hashtags: Array.isArray(hashtags) ? hashtags : [],
    comments: [],
    pseudonym: typeof pseudonym === 'string' && pseudonym.trim() ? pseudonym.trim() : 'Anonymous',
  };
  stories.unshift(newStory); // Add to top
  await writeStories(stories);
  return NextResponse.json(newStory, { status: 201 });
} 