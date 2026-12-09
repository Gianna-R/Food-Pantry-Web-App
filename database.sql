-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  first_name text NOT NULL DEFAULT ''::text,
  last_name text NOT NULL DEFAULT ''::text,
  email text NOT NULL UNIQUE,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  phone_number text CHECK (phone_number IS NULL OR char_length(phone_number) <= 40 AND char_length(regexp_replace(phone_number, '[^0-9]'::text, ''::text, 'g'::text)) >= 10 AND char_length(regexp_replace(phone_number, '[^0-9]'::text, ''::text, 'g'::text)) <= 15),
  preferred_selection text CHECK (preferred_selection IS NULL OR (preferred_selection = ANY (ARRAY['email'::text, 'phone'::text]))),
  user_id uuid DEFAULT id UNIQUE,
  phone text DEFAULT phone_number,
  preferred_contact text DEFAULT COALESCE(preferred_selection, 'email'::text),
  contact_email text,
  role text NOT NULL DEFAULT 'general'::text CHECK (role = ANY (ARRAY['general'::text, 'volunteer'::text, 'manager'::text, 'admin'::text])),
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.waiver_versions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  version_label text NOT NULL UNIQUE CHECK (btrim(version_label) <> ''::text),
  title text NOT NULL CHECK (btrim(title) <> ''::text),
  body text NOT NULL CHECK (btrim(body) <> ''::text),
  published_by uuid NOT NULL,
  published_at timestamp with time zone NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT waiver_versions_pkey PRIMARY KEY (id),
  CONSTRAINT waiver_versions_published_by_fkey FOREIGN KEY (published_by) REFERENCES public.profiles(user_id)
);
CREATE TABLE public.waiver_acceptances (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  waiver_version_id uuid NOT NULL,
  printed_name text NOT NULL CHECK (btrim(printed_name) <> ''::text),
  age_18_confirmed boolean NOT NULL CHECK (age_18_confirmed),
  accepted_at timestamp with time zone NOT NULL DEFAULT clock_timestamp(),
  CONSTRAINT waiver_acceptances_pkey PRIMARY KEY (id),
  CONSTRAINT waiver_acceptances_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(user_id),
  CONSTRAINT waiver_acceptances_waiver_version_id_fkey FOREIGN KEY (waiver_version_id) REFERENCES public.waiver_versions(id)
);
CREATE TABLE public.volunteer_shifts (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (btrim(title) <> ''::text),
  starts_at timestamp with time zone NOT NULL,
  ends_at timestamp with time zone NOT NULL,
  capacity integer NOT NULL CHECK (capacity > 0),
  status text NOT NULL DEFAULT 'open'::text CHECK (status = ANY (ARRAY['open'::text, 'closed'::text, 'cancelled'::text])),
  created_by uuid NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT volunteer_shifts_pkey PRIMARY KEY (id),
  CONSTRAINT volunteer_shifts_created_by_fkey FOREIGN KEY (created_by) REFERENCES public.profiles(user_id)
);
CREATE TABLE public.volunteer_registrations (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  shift_id uuid NOT NULL,
  waiver_acceptance_id uuid NOT NULL,
  booking_status text NOT NULL DEFAULT 'booked'::text CHECK (booking_status = ANY (ARRAY['booked'::text, 'cancelled'::text])),
  attendance_status text CHECK (attendance_status = ANY (ARRAY['attended'::text, 'no_show'::text])),
  booked_at timestamp with time zone NOT NULL DEFAULT clock_timestamp(),
  cancelled_at timestamp with time zone,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  checked_in_at timestamp with time zone,
  checked_in_by uuid,
  CONSTRAINT volunteer_registrations_pkey PRIMARY KEY (id),
  CONSTRAINT volunteer_registrations_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(user_id),
  CONSTRAINT volunteer_registrations_shift_id_fkey FOREIGN KEY (shift_id) REFERENCES public.volunteer_shifts(id),
  CONSTRAINT volunteer_registrations_checked_in_by_fkey FOREIGN KEY (checked_in_by) REFERENCES public.profiles(user_id),
  CONSTRAINT volunteer_registrations_user_id_waiver_acceptance_id_fkey FOREIGN KEY (waiver_acceptance_id) REFERENCES public.waiver_acceptances(id),
  CONSTRAINT volunteer_registrations_user_id_waiver_acceptance_id_fkey FOREIGN KEY (user_id) REFERENCES public.waiver_acceptances(user_id)
);
