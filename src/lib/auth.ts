import { createUser, getUserByUsername, verifyPassword } from './db';
import type { Session } from './types';

const sessions = new Map<string, Session>();

export function generateSessionId(): string {
  return crypto.randomUUID();
}

export function login(username: string, password: string): string | null {
  const user = getUserByUsername(username);
  if (!user || !verifyPassword(password, user.password)) {
    return null;
  }
  const sessionId = generateSessionId();
  sessions.set(sessionId, { userId: user.id, username: user.username });
  return sessionId;
}

export function register(username: string, password: string): boolean {
  if (getUserByUsername(username)) {
    return false;
  }
  return createUser(username, password) !== null;
}

export function getSession(sessionId: string | undefined): Session | null {
  if (!sessionId) return null;
  return sessions.get(sessionId) || null;
}

export function logout(sessionId: string): void {
  sessions.delete(sessionId);
}

export function requireAuth(sessionId: string | undefined): Session | null {
  if (!sessionId) return null;
  return getSession(sessionId);
}
