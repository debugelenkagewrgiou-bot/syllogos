
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/client";
import { LogIn, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) throw loginError;

      const { data, error: claimsError } =
        await supabase.auth.getClaims();

      if (claimsError) throw claimsError;

      if (data?.claims?.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        throw new Error(
          "Ο λογαριασμός δεν έχει δικαιώματα διαχειριστή."
        );
      }

      router.replace("/admin");
      router.refresh();

    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Αποτυχία σύνδεσης.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F5EC] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-[#123C56]">
            Ο Ψηλορείτης
          </h1>
          <p className="mt-2 text-gray-500">
            Σύνδεση διαχειριστή
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border p-3 outline-none focus:border-[#123C56]"
              placeholder="Το email σου"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Κωδικός πρόσβασης
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border p-3 outline-none focus:border-[#123C56]"
              placeholder="Ο κωδικός σου"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C56] p-3 font-semibold text-white transition hover:bg-[#9E2638] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <LogIn size={20} />
            )}
            Σύνδεση
          </button>
        </form>
      </div>
    </main>
  );
}
