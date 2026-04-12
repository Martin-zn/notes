import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname$1 = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname$1, "../../data/app.db");
mkdirSync(join(__dirname$1, "../../data"), { recursive: true });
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
const testUser = db.prepare("SELECT * FROM users WHERE username = ?").get("prueba@prueba.cl");
if (!testUser) {
  const hashedPassword = bcrypt.hashSync("123456", 10);
  db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run("prueba@prueba.cl", hashedPassword);
}
function createUser(username, password) {
  const hashedPassword = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    const result = stmt.run(username, hashedPassword);
    db.prepare("INSERT INTO user_settings (user_id, theme) VALUES (?, ?)").run(result.lastInsertRowid, "system");
    return Number(result.lastInsertRowid);
  } catch {
    return null;
  }
}
function getUserByUsername(username) {
  const stmt = db.prepare("SELECT * FROM users WHERE username = ?");
  return stmt.get(username);
}
function verifyPassword(password, hash) {
  return bcrypt.compareSync(password, hash);
}
function getNotes(userId) {
  const stmt = db.prepare("SELECT * FROM notes WHERE user_id = ? ORDER BY is_pinned DESC, created_at DESC");
  return stmt.all(userId);
}
function getNote(id, userId) {
  const stmt = db.prepare("SELECT * FROM notes WHERE id = ? AND user_id = ?");
  return stmt.get(id, userId);
}
function createNote(userId, title, content, isReminder = false, reminderDate = null, tags = null, isPinned = false) {
  const stmt = db.prepare("INSERT INTO notes (user_id, title, content, is_reminder, reminder_date, tags, is_pinned) VALUES (?, ?, ?, ?, ?, ?, ?)");
  const result = stmt.run(userId, title, content, isReminder ? 1 : 0, reminderDate, tags, isPinned ? 1 : 0);
  return Number(result.lastInsertRowid);
}
function updateNote(id, userId, title, content, isReminder = false, reminderDate = null, tags = null, isPinned = false) {
  const stmt = db.prepare("UPDATE notes SET title = ?, content = ?, is_reminder = ?, reminder_date = ?, tags = ?, is_pinned = ? WHERE id = ? AND user_id = ?");
  const result = stmt.run(title, content, isReminder ? 1 : 0, reminderDate, tags, isPinned ? 1 : 0, id, userId);
  return result.changes > 0;
}
function deleteNote(id, userId) {
  const stmt = db.prepare("DELETE FROM notes WHERE id = ? AND user_id = ?");
  const result = stmt.run(id, userId);
  return result.changes > 0;
}

const sessions = /* @__PURE__ */ new Map();
function generateSessionId() {
  return crypto.randomUUID();
}
function login(username, password) {
  const user = getUserByUsername(username);
  if (!user || !verifyPassword(password, user.password)) {
    return null;
  }
  const sessionId = generateSessionId();
  sessions.set(sessionId, { userId: user.id, username: user.username });
  return sessionId;
}
function register(username, password) {
  if (getUserByUsername(username)) {
    return false;
  }
  return createUser(username, password) !== null;
}
function getSession(sessionId) {
  if (!sessionId) return null;
  return sessions.get(sessionId) || null;
}
function logout(sessionId) {
  sessions.delete(sessionId);
}

export { logout as a, getNote as b, createNote as c, getNotes as d, deleteNote as e, getSession as g, login as l, register as r, updateNote as u };
