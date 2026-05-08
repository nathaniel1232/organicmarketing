"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { getSupabaseBrowser } from "@/lib/supabase";

export function SignInClient() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const supabase = getSupabaseBrowser();

    if (!supabase) {
      window.location.href = "/onboarding";
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });

    setLoading(false);
    setMessage(error ? error.message : "Check your email for the sign-in link.");
  }

  return (
    <main className="signin-page">
      <section className="signin-shell">
        <Link href="/" className="back-link">
          Back
        </Link>
        <span className="eyebrow">Sign in</span>
        <h1>Pick up your sprint.</h1>
        <p>Use a magic link to get back to your saved growth program.</p>
        <form onSubmit={submit}>
          <label>
            Email
            <span className="input-with-icon">
              <Mail size={18} />
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                type="email"
                required
              />
            </span>
          </label>
          <button className="button button--primary button--full" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send magic link"} <ArrowRight size={18} />
          </button>
        </form>
        {message && <p className="form-message">{message}</p>}
      </section>
    </main>
  );
}
