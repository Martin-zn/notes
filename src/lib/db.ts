import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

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
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

const testUser = db.prepare('SELECT * FROM users WHERE username = ?').get('prueba@prueba.cl');
if (!testUser) {
  const hashedPassword = bcrypt.hashSync('123456', 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run('prueba@prueba.cl', hashedPassword);
}

export function createUser(username: string, password: string) {
  const hashedPassword = bcrypt.hashSync(password, 10);
  try {
    const stmt = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
    const result = stmt.run(username, hashedPassword);
    return result.lastInsertRowid;
  } catch {
    return null;
  }
}

export function getUserByUsername(username: string) {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
  return stmt.get(username);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compareSync(password, hash);
}

export function getNotes(userId: number) {
  const stmt = db.prepare('SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC');
  return stmt.all(userId);
}

export function getNote(id: number, userId: number) {
  const stmt = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
  return stmt.get(id, userId);
}

export function createNote(userId: number, title: string, content: string) {
  const stmt = db.prepare('INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)');
  const result = stmt.run(userId, title, content);
  return result.lastInsertRowid;
}

export function updateNote(id: number, userId: number, title: string, content: string) {
  const stmt = db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?');
  const result = stmt.run(title, content, id, userId);
  return result.changes > 0;
}

export function deleteNote(id: number, userId: number) {
  const stmt = db.prepare('DELETE FROM notes WHERE id = ? AND user_id = ?');
  const result = stmt.run(id, userId);
  return result.changes > 0;
}
