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
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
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
    return result.lastInsertRowid;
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
  const stmt = db.prepare("SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC");
  return stmt.all(userId);
}
function getNote(id, userId) {
  const stmt = db.prepare("SELECT * FROM notes WHERE id = ? AND user_id = ?");
  return stmt.get(id, userId);
}
function createNote(userId, title, content) {
  const stmt = db.prepare("INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)");
  const result = stmt.run(userId, title, content);
  return result.lastInsertRowid;
}
function updateNote(id, userId, title, content) {
  const stmt = db.prepare("UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?");
  const result = stmt.run(title, content, id, userId);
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
  return sessions.get(sessionId) || null;
}
function logout(sessionId) {
  sessions.delete(sessionId);
}

export { logout as a, getNote as b, createNote as c, getNotes as d, deleteNote as e, getSession as g, login as l, register as r, updateNote as u };
