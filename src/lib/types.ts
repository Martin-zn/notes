export interface User {
  id: number;
  username: string;
  password: string;
}

export interface Note {
  id: number;
  user_id: number;
  title: string;
  content: string;
  is_reminder: number;
  reminder_date: string | null;
  tags: string | null;
  is_pinned: number;
  created_at: string;
}

export interface Session {
  userId: number;
  username: string;
}

export interface NoteWithPreview extends Note {
  preview: string;
  hasContent: boolean;
}

export interface ToolUsage {
  id: number;
  user_id: number;
  tool_type: string;
  started_at: string;
  ended_at: string | null;
  duration_seconds: number | null;
}

export interface UserSettings {
  user_id: number;
  theme: string;
  sound_enabled: number;
}

export interface SharedNote {
  id: number;
  note_id: number;
  share_token: string;
  created_at: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ReminderCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOverdue: boolean;
  isToday: boolean;
}