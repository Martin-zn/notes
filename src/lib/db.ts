import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import type { User, Note, ToolUsage, UserSettings } from './types';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, '../../data/app.db');

mkdirSync(join(__dirname, '../../data'), { recursive: true });

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    is_reminder INTEGER DEFAULT 0,
    reminder_date TEXT,
    tags TEXT,
    is_pinned INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS tools_usage (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    tool_type TEXT NOT NULL,
    started_at TEXT NOT NULL,
    ended_at TEXT,
    duration_seconds INTEGER,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id INTEGER PRIMARY KEY,
    theme TEXT DEFAULT 'system',
    sound_enabled INTEGER DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS shared_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    note_id INTEGER NOT NULL,
    share_token TEXT UNIQUE NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id)
  );
`);

const testUser = db.prepare('SELECT * FROM users WHERE username = ?').get('prueba@prueba.cl') as User | undefined;
if (!testUser) {
  const hashedPassword = bcrypt.hashSync('123456', 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('prueba@prueba.cl', hashedPassword);
}

export function createUser(username: string, password: string): number | null {
  const hashedPassword = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
    const result = stmt.run(username, hashedPassword);
    db.prepare('INSERT INTO user_settings (user_id, theme) VALUES (?, ?)').run(result.lastInsertRowid, 'system');
    return Number(result.lastInsertRowid);
  } catch {
    return null;
  }
}

export function getUserByUsername(username: string): User | undefined {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
  return stmt.get(username) as User | undefined;
}

export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

export function getNotes(userId: number): Note[] {
  const stmt = db.prepare('SELECT * FROM notes WHERE user_id = ? ORDER BY is_pinned DESC, created_at DESC');
  return stmt.all(userId) as Note[];
}

export function getReminders(userId: number): Note[] {
  const stmt = db.prepare('SELECT * FROM notes WHERE user_id = ? AND is_reminder = 1 AND reminder_date IS NOT NULL ORDER BY reminder_date ASC');
  return stmt.all(userId) as Note[];
}

export function searchNotes(userId: number, query: string): Note[] {
  const stmt = db.prepare('SELECT * FROM notes WHERE user_id = ? AND (title LIKE ? OR content LIKE ?) ORDER BY is_pinned DESC, created_at DESC');
  const searchTerm = `%${query}%`;
  return stmt.all(userId, searchTerm, searchTerm) as Note[];
}

export function getNote(id: number, userId: number): Note | undefined {
  const stmt = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
  return stmt.get(id, userId) as Note | undefined;
}

export function getNoteById(id: number): Note | undefined {
  const stmt = db.prepare('SELECT * FROM notes WHERE id = ?');
  return stmt.get(id) as Note | undefined;
}

export function createNote(userId: number, title: string, content: string, isReminder: boolean = false, reminderDate: string | null = null, tags: string | null = null, isPinned: boolean = false): number {
  const stmt = db.prepare('INSERT INTO notes (user_id, title, content, is_reminder, reminder_date, tags, is_pinned) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const result = stmt.run(userId, title, content, isReminder ? 1 : 0, reminderDate, tags, isPinned ? 1 : 0);
  return Number(result.lastInsertRowid);
}

export function updateNote(id: number, userId: number, title: string, content: string, isReminder: boolean = false, reminderDate: string | null = null, tags: string | null = null, isPinned: boolean = false): boolean {
  const stmt = db.prepare('UPDATE notes SET title = ?, content = ?, is_reminder = ?, reminder_date = ?, tags = ?, is_pinned = ? WHERE id = ? AND user_id = ?');
  const result = stmt.run(title, content, isReminder ? 1 : 0, reminderDate, tags, isPinned ? 1 : 0, id, userId);
  return result.changes > 0;
}

export function togglePinNote(id: number, userId: number): boolean {
  const stmt = db.prepare('UPDATE notes SET is_pinned = CASE WHEN is_pinned = 1 THEN 0 ELSE 1 END WHERE id = ? AND user_id = ?');
  const result = stmt.run(id, userId);
  return result.changes > 0;
}

export function deleteNote(id: number, userId: number): boolean {
  const stmt = db.prepare('DELETE FROM notes WHERE id = ? AND user_id = ?');
  const result = stmt.run(id, userId);
  return result.changes > 0;
}

export function getTags(userId: number): string[] {
  const notes = db.prepare('SELECT tags FROM notes WHERE user_id = ? AND tags IS NOT NULL').all(userId) as Note[];
  const allTags = new Set<string>();
  notes.forEach(note => {
    if (note.tags) {
      try {
        const parsed = JSON.parse(note.tags);
        if (Array.isArray(parsed)) {
          parsed.forEach((tag: string) => allTags.add(tag));
        }
      } catch {}
    }
  });
  return Array.from(allTags).sort();
}

export function filterByTag(userId: number, tag: string): Note[] {
  const stmt = db.prepare('SELECT * FROM notes WHERE user_id = ? AND tags LIKE ? ORDER BY is_pinned DESC, created_at DESC');
  return stmt.all(userId, `%${tag}%`) as Note[];
}

export function saveToolUsage(userId: number, toolType: string, durationSeconds: number): number {
  const stmt = db.prepare('INSERT INTO tools_usage (user_id, tool_type, started_at, ended_at, duration_seconds) VALUES (?, ?, datetime("now"), datetime("now"), ?)');
  const result = stmt.run(userId, toolType, durationSeconds);
  return Number(result.lastInsertRowid);
}

export function getToolUsageHistory(userId: number, toolType: string): ToolUsage[] {
  const stmt = db.prepare('SELECT * FROM tools_usage WHERE user_id = ? AND tool_type = ? ORDER BY started_at DESC LIMIT 50');
  return stmt.all(userId, toolType) as ToolUsage[];
}

export function getSettings(userId: number): UserSettings {
  const stmt = db.prepare('SELECT * FROM user_settings WHERE user_id = ?');
  const settings = stmt.get(userId) as UserSettings | undefined;
  if (!settings) {
    db.prepare('INSERT INTO user_settings (user_id, theme) VALUES (?, ?)').run(userId, 'system');
    return { user_id: userId, theme: 'system', sound_enabled: 1 };
  }
  return settings;
}

export function updateSettings(userId: number, theme: string, soundEnabled: boolean): boolean {
  const stmt = db.prepare('UPDATE user_settings SET theme = ?, sound_enabled = ? WHERE user_id = ?');
  const result = stmt.run(theme, soundEnabled ? 1 : 0, userId);
  return result.changes > 0;
}

export function shareNote(noteId: number): string {
  const token = crypto.randomUUID();
  db.prepare('INSERT INTO shared_notes (note_id, share_token) VALUES (?, ?)').run(noteId, token);
  return token;
}

export function getSharedNote(token: string): Note | undefined {
  const stmt = db.prepare(`
    SELECT n.* FROM notes n
    JOIN shared_notes s ON n.id = s.note_id
    WHERE s.share_token = ?
  `);
  return stmt.get(token) as Note | undefined;
}
