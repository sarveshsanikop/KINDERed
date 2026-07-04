import { supabase } from "@/lib/supabase";

export async function saveUserInterests(
  interestIds: number[]
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not found");

  await supabase
    .from("user_interests")
    .delete()
    .eq("user_id", user.id);

  const rows = interestIds.map((id) => ({
    user_id: user.id,
    interest_id: id,
  }));

  return await supabase
    .from("user_interests")
    .insert(rows);
}