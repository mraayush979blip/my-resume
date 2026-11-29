import { studentPosts, type StudentPost } from '../studentPosts';
import { LinkedInIcon } from './Icons';

const TONES = ['#1f2f5c', '#2f4a32', '#b4532a', '#5b4bd1', '#7a2c1e', '#1d5a3a', '#22303a', '#e07a2e'];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

function PostCard({ post, i }: { post: StudentPost; i: number }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noreferrer"
      className="group flex w-[300px] shrink-0 flex-col rounded-2xl border border-rule bg-paper p-5 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.35)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent sm:w-[340px]"
    >
      <div className="flex items-center gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white"
          style={{ background: TONES[i % TONES.length] }}
        >
          {initials(post.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{post.name}</span>
          <span className="block truncate text-xs text-muted">{post.title}</span>
        </span>
        <LinkedInIcon className="size-5 shrink-0 text-[#0a66c2]" />
      </div>
      <p className="mt-4 line-clamp-6 whitespace-pre-line text-[14px] leading-relaxed text-ink-2">{post.text}</p>
      <div className="mt-auto flex items-center justify-between pt-4 font-mono text-[11px] text-muted">
        <span>
          {post.likes} reactions · {post.comments} comments
        </span>
        <span className="text-ink transition-colors group-hover:text-accent">View post ↗</span>
      </div>
    </a>
  );
}

function Row({ posts, reverse, offset }: { posts: StudentPost[]; reverse?: boolean; offset: number }) {
  // content is doubled so the loop is seamless; the animation moves it by exactly half
  return (
    <div className="marquee-row group/row flex overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className={`marquee-track flex gap-5 pr-5 ${reverse ? 'marquee-reverse' : ''}`}>
        {[...posts, ...posts].map((p, k) => (
          <PostCard key={k} post={p} i={offset + (k % posts.length)} />
        ))}
      </div>
    </div>
  );
}

export default function StudentWall() {
  const half = Math.ceil(studentPosts.length / 2);
  const likes = studentPosts.reduce((a, p) => a + p.likes, 0);
  const comments = studentPosts.reduce((a, p) => a + p.comments, 0);
  return (
    <div>
      <div className="mx-auto mb-12 grid max-w-[1400px] gap-8 px-4 sm:px-8 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold lg:col-span-8">
          350+ students. {studentPosts.length} of them posted about it.
        </h2>
        <p className="self-end text-lg text-ink-2 lg:col-span-4">
          Public LinkedIn posts from people learning on LevelOne — {likes} reactions and {comments} comments between them.
          Tap any card to read the original.
        </p>
      </div>
      <Row posts={studentPosts.slice(0, half)} offset={0} />
      <Row posts={studentPosts.slice(half)} offset={half} reverse />
      <div className="mx-auto mt-8 max-w-[1400px] px-4 sm:px-8">
        <a href="https://levelonedev.tech" target="_blank" rel="noreferrer" className="link-u font-mono text-sm">
          levelonedev.tech ↗
        </a>
      </div>
    </div>
  );
}
