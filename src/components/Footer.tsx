import { profile } from '../data';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-rule px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-[1400px] items-center justify-end gap-5">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink-2 hover:text-accent">
          <GitHubIcon />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink-2 hover:text-accent">
          <LinkedInIcon />
        </a>
      </div>
    </footer>
  );
}
