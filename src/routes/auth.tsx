import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { signIn, signUp } from "@/lib/auth";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [verificationSent, setVerificationSent] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    if (isLogin) {
      const { error } = await signIn(email, password);

      setLoading(false);

      if (error) {
        alert(error.message);
        return;
      }

      navigate({ to: "/" });
      return;
    }

    const { data, error } = await signUp(
      email,
      password,
      fullName
    );

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    if (!data.user) {
      alert("User not created");
      return;
    }

    setRegisteredEmail(email);
    setVerificationSent(true);
  }

  if (verificationSent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-lg text-center">

          <div className="mb-6 text-6xl">📩</div>

          <h1 className="text-3xl font-black">
            Verify your email
          </h1>

          <p className="mt-4 text-muted-foreground">
            Your account has been created successfully.
          </p>

          <p className="mt-2">
            We've sent a verification email to:
          </p>

          <p className="mt-2 font-bold break-all">
            {registeredEmail}
          </p>

          <p className="mt-6 text-sm text-muted-foreground">
            Please check your inbox (and spam folder), click the verification link,
            then return here and log in.
          </p>

          <button
            onClick={() => {
              setVerificationSent(false);
              setIsLogin(true);
            }}
            className="mt-8 w-full rounded-xl bg-violet-600 py-3 font-bold text-white hover:bg-violet-700 transition"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-lg">

        <h1 className="mb-2 text-center text-4xl font-black">
          Kindred
        </h1>

        <p className="mb-8 text-center text-muted-foreground">
          {isLogin
            ? "Welcome back"
            : "Create your account"}
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {!isLogin && (
            <input
              className="w-full rounded-xl border p-3"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            className="w-full rounded-xl border p-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="w-full rounded-xl border p-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 py-3 font-bold text-white hover:bg-violet-700 transition disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="mt-6 w-full text-center text-sm text-violet-600 hover:underline"
        >
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </button>

      </div>
    </div>
  );
}