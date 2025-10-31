import { NextResponse } from 'next/server';
import fs from 'fs-extra';
import path from 'path';
import type { Story, Comment } from '../../route';

const STORIES_FILE = path.resolve(process.cwd(), 'stories.json');
const MODERATOR_TOKEN = 'SECRET_MOD_TOKEN';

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

function findComment(comments: Comment[], id: string): Comment | null {
  for (const c of comments) {
    if (c.id === id) return c;
    const found = findComment(c.replies, id);
    if (found) return found;
  }
  return null;
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const { text, parentCommentId } = await req.json();
  if (!text || typeof text !== 'string') {
    return NextResponse.json({ error: 'Invalid comment' }, { status: 400 });
  }
  const stories = await readStories();
  const story = stories.find((s: Story) => s.id === id);
  if (!story) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 });
  }
  const comment: Comment = { id: Date.now().toString() + Math.random().toString(36).slice(2), text, replies: [] };
  if (parentCommentId) {
    const parent = findComment(story.comments, parentCommentId);
    if (!parent) {
      return NextResponse.json({ error: 'Parent comment not found' }, { status: 404 });
    }
    parent.replies.push(comment);
  } else {
    story.comments.push(comment);
  }
  await writeStories(stories);
  return NextResponse.json(comment, { status: 201 });
}

function deleteCommentRecursive(comments: Comment[], commentId: string): boolean {
  for (let i = 0; i < comments.length; i++) {
    if (comments[i].id === commentId) {
      comments.splice(i, 1);
      return true;
    }
    if (comments[i].replies && deleteCommentRecursive(comments[i].replies, commentId)) {
      return true;
    }
  }
  return false;
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const url = new URL(req.url);
  const commentId = url.searchParams.get('commentId');
  const token = req.headers.get('x-moderator-token');
  if (token !== MODERATOR_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!commentId) {
    return NextResponse.json({ error: 'Missing commentId' }, { status: 400 });
  }
  const stories = await readStories();
  const story = stories.find((s: Story) => s.id === id);
  if (!story) {
    return NextResponse.json({ error: 'Story not found' }, { status: 404 });
  }
  const deleted = deleteCommentRecursive(story.comments, commentId);
  if (!deleted) {
    return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
  }
  await writeStories(stories);
  return NextResponse.json({ success: true });
} 