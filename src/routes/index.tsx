import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      throw redirect({
        to: "/auth",
      });
    }
  },

  component: Home,
});

function Home() {
  return (
    <div className="flex h-screen items-center justify-center text-3xl font-bold">
      Welcome to Kindred 🎉
    </div>
  );
}