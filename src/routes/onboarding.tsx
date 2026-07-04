import { MobileShell } from "@/components/MobileShell";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { saveProfile } from "@/services/profile.service";
import { saveUserInterests } from "@/services/interests.service";
import { saveLookingFor } from "@/services/lookingFor.service";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [{ title: "Welcome — Kindred" }] }),
  component: Onboarding,
});

const lookingFor = [
  { id: "friends", label: "Friends", emoji: "🤝" },
  { id: "activity", label: "Activity partners", emoji: "🏸" },
  { id: "travel", label: "Travel buddies", emoji: "✈️" },
  { id: "study", label: "Study partners", emoji: "📚" },
  { id: "network", label: "Networking", emoji: "💼" },
  { id: "dating", label: "Dating (optional)", emoji: "💜" },
];

function Onboarding() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [availableInterests, setAvailableInterests] = useState<
    { id: number; name: string }[]
  >([]);
  const [selInterests, setSelInterests] = useState<number[]>([]);
  const [selLooking, setSelLooking] = useState<string[]>([
    "friends",
    "activity",
  ]);

  const [name, setName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [pronouns, setPronouns] = useState("she/her");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const steps = ["Welcome", "You", "Interests", "Looking for", "All set"];
  const total = steps.length;

  useEffect(() => {
    loadInterests();
  }, []);

  async function loadInterests() {
    const { data, error } = await supabase
      .from("interests")
      .select("*")
      .order("name");

    if (!error && data) {
      setAvailableInterests(data);
    }
  }

  return (
    <MobileShell hideNav>
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-3 px-4 pt-4">
          {step > 0 ? (
            <button onClick={() => setStep(s => s - 1)} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : <div className="w-10" />}
          <div className="flex flex-1 gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= step ? "bg-gradient-primary" : "bg-border")} />
            ))}
          </div>
          <div className="w-10" />
        </header>

        <div className="flex-1 overflow-y-auto px-6 pt-6">
          {step === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center animate-float-up">
              <div className="bg-gradient-sunset relative grid h-32 w-32 place-items-center rounded-[36px] shadow-glow">
                <span className="text-6xl">💜</span>
              </div>
              <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight">
                Welcome to<br /><span className="text-gradient">Kindred</span>
              </h1>
              <p className="mt-3 max-w-xs text-muted-foreground">
                Find friends, activity partners, and communities through the things you love.
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="animate-float-up">
              <h2 className="text-3xl font-black">Tell us about you</h2>
              <p className="mt-1 text-sm text-muted-foreground">This is how others will see you.</p>

              <div className="mt-6 space-y-4">
                <Field label="Name">
                  <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" className="input-plain" />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Birthday">
                    <input
                      type="date"
                      value={birthday}
                      onChange={(e) => setBirthday(e.target.value)}
                      className="input-plain"
                    />
                  </Field>
                  <Field label="Pronouns">
                    <select
                      value={pronouns}
                      onChange={(e) => setPronouns(e.target.value)}
                      className="input-plain"
                    >
                      <option>she/her</option>
                      <option>he/him</option>
                      <option>they/them</option>
                    </select>
                  </Field>
                </div>
                <Field label="Location">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      placeholder="City"
                      value={city}
                      onChange={(e)=>setCity(e.target.value)}
                      className="input-plain"
                    />
                    <input
                      placeholder="Country"
                      value={country}
                      onChange={(e)=>setCountry(e.target.value)}
                      className="input-plain"
                    />
                  </div>
                </Field>
                <Field label="Languages">
                  <div className="flex flex-wrap gap-1.5">
                    {["English","Spanish","Mandarin","French","Korean","Japanese"].map(l => (
                      <button key={l} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">{l}</button>
                    ))}
                  </div>
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-float-up">
              <h2 className="text-3xl font-black">What do you love?</h2>
              <p className="mt-1 text-sm text-muted-foreground">Pick at least 5. Better matches with more.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {availableInterests.map((interest) => {
                  const on = selInterests.includes(interest.id);

                  return (
                    <button
                      key={interest.id}
                      onClick={() =>
                        setSelInterests((prev) =>
                          on
                            ? prev.filter((x) => x !== interest.id)
                            : [...prev, interest.id]
                        )
                      }
                      className={cn(
                        "rounded-2xl border px-3.5 py-2 text-sm font-semibold transition",
                        on
                          ? "bg-gradient-primary text-primary-foreground border-transparent shadow-soft scale-105"
                          : "bg-card border-border text-foreground/80"
                      )}
                    >
                      {interest.name}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-xs font-semibold text-primary">{selInterests.length} selected</p>
            </div>
          )}

          {step === 3 && (
            <div className="animate-float-up">
              <h2 className="text-3xl font-black">What are you here for?</h2>
              <p className="mt-1 text-sm text-muted-foreground">Choose any that apply.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {lookingFor.map((l) => {
                  const on = selLooking.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => setSelLooking(prev => on ? prev.filter(x=>x!==l.id) : [...prev, l.id])}
                      className={cn(
                        "relative flex flex-col items-start gap-2 rounded-3xl border p-4 text-left transition",
                        on ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card",
                      )}
                    >
                      <span className="text-3xl">{l.emoji}</span>
                      <span className="text-sm font-bold">{l.label}</span>
                      {on && (
                        <span className="bg-gradient-primary absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full text-primary-foreground">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex h-full flex-col items-center justify-center text-center animate-float-up">
              <div className="bg-gradient-sunset grid h-32 w-32 place-items-center rounded-[36px] shadow-glow">
                <Check className="h-14 w-14 text-white" strokeWidth={3} />
              </div>
              <h2 className="mt-8 text-3xl font-black">You're all set{name ? `, ${name.split(" ")[0]}` : ""}!</h2>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">We picked a few people and communities you might love.</p>
            </div>
          )}
        </div>

        <div className="p-5">
          {step < total - 1 ? (
            <button
              onClick={() => {
                if(step===1){
                  if(!name){
                    alert("Enter your name");
                    return;
                  }
                }
                if(step===2){
                  if(selInterests.length<5){
                    alert("Select at least 5 interests");
                    return;
                  }
                }
                setStep(step+1);
              }}
              className="bg-gradient-sunset flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-glow"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              disabled={loading}
              onClick={async () => {
                try {
                  setLoading(true);

                  await saveProfile({
                    full_name: name,
                    birthday: birthday || null,
                    pronouns: pronouns || null,
                    city: city || null,
                    country: country || null,
                  });

                  await saveUserInterests(selInterests);

                  const lookingIds = selLooking.map((item) => {
                    switch (item) {
                      case "friends":
                        return 1;
                      case "activity":
                        return 2;
                      case "travel":
                        return 3;
                      case "study":
                        return 4;
                      case "network":
                        return 5;
                      case "dating":
                        return 6;
                      default:
                        return 1;
                    }
                  });

                  await saveLookingFor(lookingIds);

                  navigate({ to: "/" });

                } catch (err) {
                  console.error(err);
                  alert("Unable to save profile");
                } finally {
                  setLoading(false);
                }
              }}
              className="bg-gradient-sunset flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-glow"
            >
              {loading ? "Saving..." : "Enter Kindred"}
            </button>
          )}
          {step > 0 && step < total - 1 && (
            <button onClick={() => setStep(total - 1)} className="mt-2 w-full py-2 text-xs font-semibold text-muted-foreground">
              Skip for now
            </button>
          )}
        </div>
      </div>
    </MobileShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}