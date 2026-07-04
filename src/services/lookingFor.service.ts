import { supabase } from "@/lib/supabase";

export async function saveLookingFor(
  ids: number[]
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not found");

  await supabase
    .from("user_looking_for")
    .delete()
    .eq("user_id", user.id);

  const rows = ids.map((id) => ({
    user_id: user.id,
    looking_for_id: id,
  }));

  return await supabase
    .from("user_looking_for")
    .insert(rows);
}