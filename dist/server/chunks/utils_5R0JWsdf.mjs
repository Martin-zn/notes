import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  gfm: true,
  breaks: true
});
function renderMarkdown(content) {
  if (!content) return "";
  const html = marked.parse(content);
  return DOMPurify.sanitize(html);
}
function parseTags(tagsString) {
  if (!tagsString) return [];
  try {
    const parsed = JSON.parse(tagsString);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function getPreview(content, maxLength = 150) {
  if (!content) return "";
  const plainText = content.replace(/[#*_`~\[\]]/g, "").replace(/\n+/g, " ").trim();
  return plainText.length > maxLength ? plainText.slice(0, maxLength) + "..." : plainText;
}

export { getPreview as g, parseTags as p, renderMarkdown as r };
