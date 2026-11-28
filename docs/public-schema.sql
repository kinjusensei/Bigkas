-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.profiles (
  id uuid NOT NULL,
  display_name text,
  email text,
  active_dialect text,
  studying_dialects text,
  daily_goal_minutes integer,
  region text,
  created_at timestamp with time zone DEFAULT now(),
  avatar_url text,
  role text DEFAULT 'user'::text,
  xp integer DEFAULT 0,
  level integer DEFAULT 1,
  deleted_at timestamp with time zone,
  is_deleted boolean DEFAULT false,
  deleted_reason text,
  tutorial_completed boolean DEFAULT false,
  privacy_accepted_at timestamp with time zone,
  privacy_version text,
  age_confirmed boolean NOT NULL DEFAULT false,
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.lesson_progress (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  lesson_id text NOT NULL,
  ease_factor double precision DEFAULT 2.5,
  interval_days integer DEFAULT 1,
  repetitions integer DEFAULT 0,
  next_review timestamp with time zone DEFAULT now(),
  last_review timestamp with time zone,
  status text DEFAULT 'new'::text,
  created_at timestamp with time zone DEFAULT now(),
  score integer,
  correct_answers integer,
  total_questions integer,
  accuracy integer,
  xp_earned integer,
  stars integer,
  badge text,
  completed_at timestamp with time zone,
  leaderboard_score integer,
  CONSTRAINT lesson_progress_pkey PRIMARY KEY (id),
  CONSTRAINT lesson_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.activity_logs (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid,
  user_email text,
  user_name text,
  action text NOT NULL,
  description text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT activity_logs_pkey PRIMARY KEY (id),
  CONSTRAINT activity_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.achievements (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  achievement_name text NOT NULL,
  description text,
  icon text,
  earned_at timestamp with time zone DEFAULT now(),
  CONSTRAINT achievements_pkey PRIMARY KEY (id),
  CONSTRAINT achievements_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.daily_streaks (
  user_id uuid NOT NULL,
  current_streak integer DEFAULT 0,
  longest_streak integer DEFAULT 0,
  last_activity timestamp with time zone,
  CONSTRAINT daily_streaks_pkey PRIMARY KEY (user_id),
  CONSTRAINT daily_streaks_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(id)
);
CREATE TABLE public.winning_streaks (
  user_id uuid NOT NULL,
  current_streak integer NOT NULL DEFAULT 0,
  longest_streak integer NOT NULL DEFAULT 0,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  last_win_date date,
  CONSTRAINT winning_streaks_pkey PRIMARY KEY (user_id),
  CONSTRAINT winning_streaks_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.practice_history (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  lesson_id text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  correct_answers integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  accuracy numeric NOT NULL DEFAULT 0,
  xp_earned integer NOT NULL DEFAULT 0,
  stars integer NOT NULL DEFAULT 0,
  badge text,
  played_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT practice_history_pkey PRIMARY KEY (id),
  CONSTRAINT practice_history_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.pretest_progress (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  lesson_id text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  passed boolean NOT NULL DEFAULT false,
  completed_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT pretest_progress_pkey PRIMARY KEY (id),
  CONSTRAINT pretest_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.bug_reports (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  user_email text,
  category text NOT NULL DEFAULT 'other'::text,
  title text NOT NULL,
  description text NOT NULL,
  screenshot_path text NOT NULL,
  app_version text,
  device_info text,
  status text NOT NULL DEFAULT 'open'::text CHECK (status = ANY (ARRAY['open'::text, 'in_progress'::text, 'resolved'::text, 'closed'::text])),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  needs_admin_reply boolean NOT NULL DEFAULT false,
  CONSTRAINT bug_reports_pkey PRIMARY KEY (id),
  CONSTRAINT bug_reports_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.notifications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  recipient_id uuid,
  kind text NOT NULL CHECK (kind = ANY (ARRAY['global'::text, 'report_response'::text])),
  title text NOT NULL CHECK (char_length(title) >= 1 AND char_length(title) <= 120),
  body text NOT NULL CHECK (char_length(body) >= 1 AND char_length(body) <= 2000),
  report_id uuid,
  created_by uuid,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT notifications_pkey PRIMARY KEY (id),
  CONSTRAINT notifications_recipient_id_fkey FOREIGN KEY (recipient_id) REFERENCES auth.users(id),
  CONSTRAINT notifications_report_id_fkey FOREIGN KEY (report_id) REFERENCES public.bug_reports(id),
  CONSTRAINT notifications_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id)
);
CREATE TABLE public.notification_reads (
  notification_id uuid NOT NULL,
  user_id uuid NOT NULL DEFAULT auth.uid(),
  read_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT notification_reads_pkey PRIMARY KEY (notification_id, user_id),
  CONSTRAINT notification_reads_notification_id_fkey FOREIGN KEY (notification_id) REFERENCES public.notifications(id),
  CONSTRAINT notification_reads_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.bug_report_messages (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL,
  sender_id uuid NOT NULL,
  body text NOT NULL CHECK (char_length(body) >= 1 AND char_length(body) <= 2000),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  sender_role text NOT NULL DEFAULT 'user'::text CHECK (sender_role = ANY (ARRAY['user'::text, 'admin'::text])),
  notification_id uuid UNIQUE,
  CONSTRAINT bug_report_messages_pkey PRIMARY KEY (id),
  CONSTRAINT bug_report_messages_report_id_fkey FOREIGN KEY (report_id) REFERENCES public.bug_reports(id),
  CONSTRAINT bug_report_messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES auth.users(id),
  CONSTRAINT bug_report_messages_notification_id_fkey FOREIGN KEY (notification_id) REFERENCES public.notifications(id)
);
CREATE TABLE public.lesson_completions (
  user_id uuid NOT NULL,
  lesson_id text NOT NULL,
  dialect text NOT NULL,
  best_score integer NOT NULL DEFAULT 0,
  passed boolean NOT NULL DEFAULT false,
  activities ARRAY NOT NULL DEFAULT '{}'::text[],
  xp_awarded ARRAY NOT NULL DEFAULT '{}'::text[],
  completed_at timestamp with time zone,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  leaderboard_score integer NOT NULL DEFAULT 0,
  status text,
  CONSTRAINT lesson_completions_pkey PRIMARY KEY (user_id, lesson_id),
  CONSTRAINT lesson_completions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);