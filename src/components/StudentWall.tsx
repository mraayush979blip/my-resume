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
      className="group flex w-[300px] shrink-0 flex-col rounded-2xl border border-rule bg-paper p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent sm:w-[340px]"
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
      <div className="mt-auto flex justify-end pt-4 font-mono text-[11px]">
        <span className="transition-colors group-hover:text-accent">View post ↗</span>
      </div>
    </a>
  );
}

function Row({ posts, reverse, offset }: { posts: StudentPost[]; reverse?: boolean; offset: number }) {
  // content is doubled so the loop is seamless; the animation moves it by exactly half
  return (
    <div className="marquee-row relative flex overflow-hidden py-3">
      {/* edge fades as overlays — cheaper than masking a moving layer */}
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent" />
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
  return (
    <div>
      <h2 className="display mx-auto mb-12 max-w-[1400px] px-4 text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold sm:px-8">
        What LevelOne students say.
      </h2>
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
