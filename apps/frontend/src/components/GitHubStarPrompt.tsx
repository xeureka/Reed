import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GithubLogo, Star, X } from '@phosphor-icons/react';

export const GITHUB_REPO_URL = 'https://github.com/xeureka/Reed';
const DISMISSED_KEY = 'reed:github-star-prompt-dismissed';

export function GitHubStarPrompt() {
  const [open, setOpen] = useState(false);
  const promptRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISSED_KEY) === 'true') return;
    } catch { /* storage can be unavailable */ }
    const timer = window.setTimeout(() => setOpen(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!promptRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    try { sessionStorage.setItem(DISMISSED_KEY, 'true'); } catch { /* storage can be unavailable */ }
  };

  if (!open) return null;

  return <aside ref={promptRef} className="github-star-prompt" role="dialog" aria-label="Star Reed on GitHub">
    <button className="github-star-prompt-close" type="button" onClick={dismiss} aria-label="Dismiss GitHub star prompt"><X size={16} /></button>
    <div className="github-star-prompt-mark" aria-hidden="true"><GithubLogo size={18} weight="fill" /><Star size={13} weight="fill" /></div>
    <div className="github-star-prompt-copy"><strong>Enjoying Reed?</strong><span>Give the reading desk a star.</span></div>
    <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" onClick={dismiss}>Star it <ArrowUpRight size={14} /></a>
  </aside>;
}
