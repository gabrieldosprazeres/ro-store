-- Fix: profile creation trigger failing on Discord signup
-- 1. Fixed JSON operator: ->> returns text, cannot chain another ->> on it
--    Changed: ->>'custom_claims'->>'global_name'
--    To:      ->'custom_claims'->>'global_name'
-- 2. Added EXCEPTION handler for unique_violation to prevent
--    "Database error saving new user" when re-signing up

CREATE OR REPLACE FUNCTION fn_create_profile_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, discord_id, discord_username, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      ''
    ),
    NEW.raw_user_meta_data->>'provider_id',
    COALESCE(
      NEW.raw_user_meta_data->'custom_claims'->>'global_name',
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      ''
    ),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
EXCEPTION WHEN unique_violation THEN
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
