import { journeyChapters } from '../data/journey';

export function getScrollProgress(): number {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

export function getActiveChapterIndex(progress: number): number {
  const count = journeyChapters.length;
  return Math.min(count - 1, Math.floor(progress * count));
}

export function scrollToChapter(index: number): void {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const targetProgress = index / Math.max(1, journeyChapters.length - 1);
  window.scrollTo({
    top: targetProgress * maxScroll,
    behavior: 'smooth',
  });
}
