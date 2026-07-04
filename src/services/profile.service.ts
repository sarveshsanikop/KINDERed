import { supabase } from "@/lib/supabase";

export type ProfileUpdate = {
  full_name: string;
  birthday: string | null;
  pronouns: string | null;
  city: string | null;
  country: string | null;
};

export async function saveProfile(profile: ProfileUpdate) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not found");

  return await supabase
    .from("profiles")
    .update(profile)
    .eq("id", user.id);
}
export type Profile = {
  id: string;
  full_name: string;
  city: string | null;
  country: string | null;
  bio: string | null;
  avatar_url: string | null;
};

export async function getProfiles() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .neq("id", user?.id);

  if (error) throw error;

  return data as Profile[];
}
export async function getMyProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not logged in");

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  return data;
}
export async function updateAvatar(url: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not logged in");

  const { error } = await supabase
    .from("profiles")
    .update({
      avatar_url: url,
    })
    .eq("id", user.id);

  if (error) throw error;
}