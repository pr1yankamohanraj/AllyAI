import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';
import type { Story } from '../route';

const MODERATOR_TOKEN = 'SECRET_MOD_TOKEN'; // Change this to a secure value in production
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

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const token = _req.headers.get('x-moderator-token');
  if (token !== MODERATOR_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const stories = await readStories();
  const idx = stories.findIndex((s: Story) => s.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 });
  }
  stories.splice(idx, 1);
  await writeStories(stories);
  return NextResponse.json({ success: true });
} 