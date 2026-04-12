import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  gfm: true,
  breaks: true,
});

export function renderMarkdown(content: string): string {
  if (!content) return '';
  const html = marked.parse(content) as string;
  return DOMPurify.sanitize(html);
}

export function extractUrls(content: string): string[] {
  const urlRegex = /(https?:\/\/[^\s\)]+)/g;
  const matches = content.match(urlRegex);
  return matches ? [...new Set(matches)] : [];
}

export function parseTags(tagsString: string | null): string[] {
  if (!tagsString) return [];
  try {
    const parsed = JSON.parse(tagsString);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function stringifyTags(tags: string[]): string {
  return JSON.stringify(tags.filter(t => t.trim()));
}

export function getPreview(content: string, maxLength: number = 150): string {
  if (!content) return '';
  const plainText = content.replace(/[#*_`~\[\]]/g, '').replace(/\n+/g, ' ').trim();
  return plainText.length > maxLength ? plainText.slice(0, maxLength) + '...' : plainText;
}

export function countDown(targetDate: string | null): { days: number; hours: number; minutes: number; seconds: number; isOverdue: boolean; isToday: boolean } {
  if (!targetDate) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isOverdue: true, isToday: false };
  }
  
  const now = new Date();
  const target = new Date(targetDate);
  const diff = target.getTime() - now.getTime();
  
  const isOverdue = diff < 0;
  const absDiff = Math.abs(diff);
  
  const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);
  
  const today = target.toDateString() === now.toDateString();
  
  return { days, hours, minutes, seconds, isOverdue, isToday: today };
}

export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}