'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';

export default function Stories() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [stories, setStories] = useState<any[]>([]);
  const [commentInputs, setCommentInputs] = useState<{ [id: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [replyInputs, setReplyInputs] = useState<{ [commentId: string]: string }>({});
  const [isModerator, setIsModerator] = useState(false);
  const [modPassword, setModPassword] = useState('');

  // Moderator post state for likes, dislikes, and comments
  const [modLikes, setModLikes] = useState(0);
  const [modDislikes, setModDislikes] = useState(0);
  const [modComments, setModComments] = useState<any[]>([]);
  const [modCommentInput, setModCommentInput] = useState('');
  const [modReplyInputs, setModReplyInputs] = useState<{ [id: string]: string }>({});

  useEffect(() => {
    fetchStories();
    // Check for moderator token in localStorage
    if (typeof window !== 'undefined') {
      setIsModerator(!!localStorage.getItem('moderatorToken'));
    }
  }, []);

  function handleModeratorLogin() {
    if (modPassword === 'SECRET_MOD_TOKEN') {
      localStorage.setItem('moderatorToken', 'SECRET_MOD_TOKEN');
      setIsModerator(true);
      setModPassword('');
    } else {
      alert('Incorrect moderator password.');
    }
  }

  function handleModeratorLogout() {
    localStorage.removeItem('moderatorToken');
    setIsModerator(false);
    router.push('/stories?mod=1');
  }

  async function fetchStories() {
    setLoading(true);
    const res = await fetch('/api/stories');
    const data = await res.json();
    setStories(data);
    setLoading(false);
  }

  async function handleLike(id: string) {
    await fetch(`/api/stories/${id}/like`, { method: 'POST' });
    fetchStories();
  }

  async function handleDislike(id: string) {
    await fetch(`/api/stories/${id}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'dislike' }),
    });
    fetchStories();
  }

  async function handleComment(id: string) {
    const text = commentInputs[id];
    if (!text?.trim()) return;
    await fetch(`/api/stories/${id}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    setCommentInputs(inputs => ({ ...inputs, [id]: '' }));
    fetchStories();
  }

  async function handleReply(storyId: string, parentCommentId: string) {
    const text = replyInputs[parentCommentId];
    if (!text?.trim()) return;
    await fetch(`/api/stories/${storyId}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, parentCommentId }),
    });
    setReplyInputs(inputs => ({ ...inputs, [parentCommentId]: '' }));
    fetchStories();
  }

  async function handleDeleteStory(id: string) {
    const token = localStorage.getItem('moderatorToken');
    if (!token) return;
    await fetch(`/api/stories/${id}`, {
      method: 'DELETE',
      headers: { 'x-moderator-token': token },
    });
    fetchStories();
  }

  async function handleDeleteComment(storyId: string, commentId: string) {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;
    const token = localStorage.getItem('moderatorToken');
    if (!token) return;
    await fetch(`/api/stories/${storyId}/comment?commentId=${commentId}`, {
      method: 'DELETE',
      headers: { 'x-moderator-token': token },
    });
    fetchStories();
  }

  function handleModLike() {
    setModLikes(l => l + 1);
  }
  function handleModDislike() {
    setModDislikes(d => d + 1);
  }
  function handleModComment() {
    if (!modCommentInput.trim()) return;
    setModComments(comments => [
      ...comments,
      { id: Date.now().toString() + Math.random().toString(36).slice(2), text: modCommentInput, replies: [] },
    ]);
    setModCommentInput('');
  }
  function handleModReply(parentId: string) {
    const text = modReplyInputs[parentId];
    if (!text?.trim()) return;
    setModComments(comments => {
      function addReply(commentsArr: any[]): any[] {
        return commentsArr.map(c => {
          if (c.id === parentId) {
            return { ...c, replies: [...(c.replies || []), { id: Date.now().toString() + Math.random().toString(36).slice(2), text, replies: [] }] };
          } else if (c.replies && c.replies.length > 0) {
            return { ...c, replies: addReply(c.replies) };
          } else {
            return c;
          }
        });
      }
      return addReply(comments);
    });
    setModReplyInputs(inputs => ({ ...inputs, [parentId]: '' }));
  }
  function handleDeleteModComment(commentId: string) {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;
    setModComments(comments => {
      function deleteRecursive(arr: any[]): any[] {
        return arr.filter(c => {
          if (c.id === commentId) return false;
          if (c.replies && c.replies.length > 0) {
            c.replies = deleteRecursive(c.replies);
          }
          return true;
        });
      }
      return deleteRecursive(comments);
    });
  }
  function renderModComments(comments: any[]) {
    return comments.map((c: any) => (
      <div key={c.id} className="bg-gray-100 rounded p-2 text-xs mb-2">
        <div className="flex items-center gap-2">
          <span>{c.text}</span>
          {isModerator && (
            <button
              onClick={() => handleDeleteModComment(c.id)}
              className="text-red-500 hover:underline text-xs font-bold ml-2"
              title="Delete comment"
            >
              Delete
            </button>
          )}
        </div>
        <div className="flex gap-2 mt-1">
          <input
            type="text"
            value={modReplyInputs[c.id] || ''}
            onChange={e => setModReplyInputs(inputs => ({ ...inputs, [c.id]: e.target.value }))}
            placeholder="Reply..."
            className="border border-[#b7a4f9] rounded px-2 py-1 text-xs flex-1"
          />
          <button
            onClick={() => handleModReply(c.id)}
            className="bg-[#8f81d6] text-white px-2 py-1 rounded-md text-xs font-bold"
          >
            Reply
          </button>
        </div>
        {Array.isArray(c.replies) && c.replies.length > 0 && (
          <div className="ml-4 mt-2 border-l-2 border-[#b7a4f9] pl-2">
            {renderModComments(c.replies)}
          </div>
        )}
      </div>
    ));
  }

  function renderComments(storyId: string, comments: any[]) {
    return comments.map((c: any) => (
      <div key={c.id} className="bg-gray-100 rounded p-2 text-xs mb-2">
        <div className="flex items-center gap-2">
          <span>{c.text}</span>
          {isModerator && (
            <button
              onClick={() => handleDeleteComment(storyId, c.id)}
              className="text-red-500 hover:underline text-xs font-bold ml-2"
              title="Delete comment"
            >
              Delete
            </button>
          )}
        </div>
        <div className="flex gap-2 mt-1">
          <input
            type="text"
            value={replyInputs[c.id] || ''}
            onChange={e => setReplyInputs(inputs => ({ ...inputs, [c.id]: e.target.value }))}
            placeholder="Reply..."
            className="border border-[#b7a4f9] rounded px-2 py-1 text-xs flex-1"
          />
          <button
            onClick={() => handleReply(storyId, c.id)}
            className="bg-[#8f81d6] text-white px-2 py-1 rounded-md text-xs font-bold"
          >
            Reply
          </button>
        </div>
        {Array.isArray(c.replies) && c.replies.length > 0 && (
          <div className="ml-4 mt-2 border-l-2 border-[#b7a4f9] pl-2">
            {renderComments(storyId, c.replies)}
          </div>
        )}
      </div>
    ));
  }

  const moderatorPost = `Welcome to the community stories space. This is a safe place to share your journey, find strength, and support one another. Remember, your voice matters. Please respect the community guidelines below.`;

  return (
    <div className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto bg-[#f9f7ff] flex flex-col items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)',
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1800px] mx-auto flex items-center justify-between px-28 py-6">
          {[
            { label: 'Home', route: '/' },
            { label: 'Resources', route: '/resources' },
            { label: 'Stories', route: '/stories' },
            { label: 'Contact', route: '/contact' },
            { label: 'Aid Provider Login', route: '/provider-login', isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => router.push(route)}
              className={`transition duration-300 font-semibold ${
                isButton
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'hover:underline px-5 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Moderator login/logout UI */}
      <div className="w-full flex justify-end items-center px-8 pt-4">
        {isModerator ? (
          <div className="flex gap-2 items-center">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-bold">Moderator: Logged In</span>
            <button
              onClick={handleModeratorLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-md shadow-md hover:bg-red-700 text-xs font-bold transition"
            >
              Logout Moderator
            </button>
          </div>
        ) : (
          searchParams.get('mod') === '1' && (
            <div className="flex gap-2 items-center">
              <input
                type="password"
                value={modPassword}
                onChange={e => setModPassword(e.target.value)}
                placeholder="Moderator password"
                className="border border-[#b7a4f9] rounded px-2 py-1 text-xs"
              />
              <button
                onClick={handleModeratorLogin}
                className="bg-[#8f81d6] text-white px-3 py-1 rounded-md shadow-md hover:bg-[#6f61c0] text-xs font-bold transition"
              >
                Login as Moderator
              </button>
            </div>
          )
        )}
      </div>

      <main className="w-full max-w-[1800px] flex flex-col items-center px-12 md:px-24 space-y-24 mt-8 mb-20">
        <section className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-6 translate-y-5">
            You Are Not Alone — Survivor Stories
          </h1>
          <p className="text-2xl text-gray-700 leading-relaxed translate-y-5">
            Real voices. Real strength. Every voice matters.
          </p>
        </section>

        <section className="bg-gray-100 rounded-lg p-10 min-h-[700px] w-full max-w-[1600px] flex flex-col gap-8 justify-start items-start">
          <article className="bg-white rounded-lg shadow-md p-6 w-96 flex flex-col justify-between text-[#3a3a3a]">
            <div>
              <h3 className="text-lg font-bold mb-1">Moderator Post</h3>
              <p className="text-xs text-gray-600 mb-4">By: AllyAI Team</p>
              <p className="leading-relaxed text-sm">{moderatorPost}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {['Community', 'Support', 'SurvivorVoices', 'Healing', 'YouAreNotAlone'].map(tag => (
                <span key={tag} className="bg-[#f0ebff] text-[#8f81d6] px-2 py-1 rounded text-xs font-semibold">#{tag}</span>
              ))}
            </div>
            <div className="flex gap-2 items-center mt-2">
              <button
                onClick={handleModLike}
                className="bg-[#8f81d6] text-white px-3 py-1 rounded-md shadow-md hover:bg-[#6f61c0] text-xs font-bold transition flex items-center gap-1"
              >
                <FaThumbsUp /> {modLikes}
              </button>
              <button
                onClick={handleModDislike}
                className="bg-[#b7a4f9] text-white px-3 py-1 rounded-md shadow-md hover:bg-[#d1c4e9] text-xs font-bold transition flex items-center gap-1"
              >
                <FaThumbsDown /> {modDislikes}
              </button>
            </div>
            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold text-[#8f81d6]">Comments</div>
              <div className="space-y-2 max-h-24 overflow-y-auto">
                {renderModComments(modComments)}
              </div>
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={modCommentInput}
                  onChange={e => setModCommentInput(e.target.value)}
                  placeholder="Add a comment..."
                  className="border border-[#b7a4f9] rounded px-2 py-1 text-xs flex-1"
                />
                <button
                  onClick={handleModComment}
                  className="bg-[#8f81d6] text-white px-2 py-1 rounded-md text-xs font-bold"
                >
                  Comment
                </button>
              </div>
            </div>
          </article>

          {/* User Stories */}
          {loading ? (
            <div className="text-center w-full">Loading stories...</div>
          ) : stories.length === 0 ? (
            <div className="text-center w-full">No stories yet. Be the first to share!</div>
          ) : (
            <div className="flex flex-wrap gap-8">
              {stories.map(story => (
                <article key={story.id} className="bg-white rounded-lg shadow-md p-6 w-96 flex flex-col justify-between text-[#3a3a3a]">
                  <div>
                    <h3 className="text-lg font-bold mb-1">{story.title}</h3>
                    <p className="text-xs text-gray-600 mb-4">By: {story.pseudonym || 'Anonymous'}</p>
                    <p className="leading-relaxed text-sm mb-4">{story.content}</p>
                    {isModerator && (
                      <button
                        onClick={() => handleDeleteStory(story.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md shadow-md hover:bg-red-700 text-xs font-bold transition mt-2"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 items-center mt-2">
                    <button
                      onClick={() => handleLike(story.id)}
                      className="bg-[#8f81d6] text-white px-3 py-1 rounded-md shadow-md hover:bg-[#6f61c0] text-xs font-bold transition flex items-center gap-1"
                    >
                      <FaThumbsUp /> {story.likes}
                    </button>
                    <button
                      onClick={() => handleDislike(story.id)}
                      className="bg-[#b7a4f9] text-white px-3 py-1 rounded-md shadow-md hover:bg-[#d1c4e9] text-xs font-bold transition flex items-center gap-1"
                    >
                      <FaThumbsDown /> {story.dislikes}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {story.hashtags && story.hashtags.map((tag: string) => (
                      <span key={tag} className="bg-[#f0ebff] text-[#8f81d6] px-2 py-1 rounded text-xs font-semibold">#{tag}</span>
                    ))}
                  </div>
                  <div className="mt-4">
                    <div className="mb-2 text-xs font-semibold text-[#8f81d6]">Comments</div>
                    <div className="space-y-2 max-h-24 overflow-y-auto">
                      {renderComments(story.id, story.comments)}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <input
                        type="text"
                        value={commentInputs[story.id] || ''}
                        onChange={e => setCommentInputs(inputs => ({ ...inputs, [story.id]: e.target.value }))}
                        placeholder="Add a comment..."
                        className="border border-[#b7a4f9] rounded px-2 py-1 text-xs flex-1"
                      />
                      <button
                        onClick={() => handleComment(story.id)}
                        className="bg-[#8f81d6] text-white px-2 py-1 rounded-md text-xs font-bold"
                      >
                        Comment
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col md:flex-row items-start justify-between gap-16 max-w-[1400px] w-full">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-xs text-center text-[#3a3a3a] flex flex-col items-center gap-6 flex-shrink-0">
            <p className="text-xl font-semibold">Want to share your story?</p>
            <button
              onClick={() => router.push('/share-your-stories')}
              className="bg-[#b7a4f9] text-white px-12 py-4 rounded-md shadow-md hover:bg-[#f0ebff] hover:text-[#8f81d6] transition font-semibold text-lg"
            >
              Share Your Story
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 flex-1 text-left text-[#3a3a3a] space-y-6">
            <h2 className="text-2xl font-bold text-[#8f81d6]">Community Posting Rules</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 text-base">
              <li>Be respectful and supportive of all community members.</li>
              <li>Do not share personally identifiable information without consent.</li>
              <li>No hate speech, harassment, or bullying.</li>
              <li>Stay on topic related to healing, support, and resources.</li>
              <li>Posts may be moderated for safety and relevance.</li>
            </ul>
            <p className="italic text-gray-600 text-base">
              By posting here, you agree to abide by these rules to keep this community safe and supportive.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}


