-- Enable uuid extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (mirrors auth.users)
CREATE TABLE public.users (
  id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email        TEXT NOT NULL,
  name         TEXT,
  analyses_used INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Projects table
CREATE TABLE public.projects (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  description  TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Screenshots table
CREATE TABLE public.screenshots (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id   UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  user_id      UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  image_url    TEXT NOT NULL,
  source_type  TEXT NOT NULL CHECK (source_type IN ('upload','url_capture')),
  source_url   TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- UX reports table
CREATE TABLE public.ux_reports (
  id                             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  screenshot_id                  UUID NOT NULL REFERENCES public.screenshots(id) ON DELETE CASCADE,
  user_id                        UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  visual_design_score            INT NOT NULL CHECK (visual_design_score BETWEEN 0 AND 100),
  usability_score                INT NOT NULL CHECK (usability_score BETWEEN 0 AND 100),
  information_architecture_score INT NOT NULL CHECK (information_architecture_score BETWEEN 0 AND 100),
  interaction_design_score       INT NOT NULL CHECK (interaction_design_score BETWEEN 0 AND 100),
  accessibility_score            INT NOT NULL CHECK (accessibility_score BETWEEN 0 AND 100),
  performance_perception_score   INT NOT NULL CHECK (performance_perception_score BETWEEN 0 AND 100),
  conversion_optimization_score  INT NOT NULL CHECK (conversion_optimization_score BETWEEN 0 AND 100),
  overall_score                  INT NOT NULL CHECK (overall_score BETWEEN 0 AND 100),
  grade                          TEXT NOT NULL CHECK (grade IN ('A','B','C','D','F')),
  brand_context                  JSONB NOT NULL DEFAULT '{}',
  plain_summary                  JSONB NOT NULL DEFAULT '{}',
  ai_summary                     TEXT,
  issues                         JSONB NOT NULL DEFAULT '[]',
  recommendations                JSONB NOT NULL DEFAULT '[]',
  created_at                     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE public.users        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.screenshots  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ux_reports   ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users own data"
  ON public.users FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users own projects"
  ON public.projects FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own screenshots"
  ON public.screenshots FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own reports"
  ON public.ux_reports FOR ALL USING (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_screenshots_user_id ON public.screenshots(user_id);
CREATE INDEX idx_screenshots_project_id ON public.screenshots(project_id);
CREATE INDEX idx_ux_reports_user_id ON public.ux_reports(user_id);
CREATE INDEX idx_ux_reports_screenshot_id ON public.ux_reports(screenshot_id);
CREATE INDEX idx_ux_reports_created_at ON public.ux_reports(created_at DESC);

-- Auto-create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.users(id, email, name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Storage bucket for screenshots
INSERT INTO storage.buckets (id, name, public)
VALUES ('screenshots', 'screenshots', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage policy: users can read/write their own files
CREATE POLICY "Users own their screenshots"
  ON storage.objects FOR ALL
  USING (bucket_id = 'screenshots' AND auth.uid()::text = (storage.foldername(name))[1]);
