import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';
import type { Story } from '../../route';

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

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const stories = await readStories();
  const story = stories.find((s: Story) => s.id === id);
  if (!story) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 });
  }
  let type = 'like';
  try {
    const body = await req.json();
    if (body && body.type === 'dislike') type = 'dislike';
  } catch {}
  if (type === 'dislike') {
    story.dislikes += 1;
  } else {
    story.likes += 1;
  }
  await writeStories(stories);
  return NextResponse.json({ likes: story.likes, dislikes: story.dislikes });
} 