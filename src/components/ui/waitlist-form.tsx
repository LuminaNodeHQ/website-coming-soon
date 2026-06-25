"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Loader2 } from "lucide-react";

interface WaitlistFormProps extends React.HTMLAttributes<HTMLFormElement> {}

export function WaitlistForm({ className, ...props }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-center justify-center h-14 w-full max-w-sm rounded-full border border-[rgba(255,255,255,0.08)] bg-[#0A0A0A] text-white text-sm shadow-[inset_0px_2px_4px_rgba(0,0,0,0.4)]",
          className
        )}
      >
        You&apos;re on the list.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("relative flex w-full max-w-sm items-center group", className)}
      {...props}
    >
      {/* Brand Gradient Focus Glow (absolute behind input) */}
      <div className="absolute -inset-0.5 bg-lumina-gradient rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none"></div>
      
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@example.com"
        aria-label="Email Address"
        required
        disabled={status === "loading"}
        className="relative h-14 w-full rounded-full bg-[#050505] border border-[rgba(255,255,255,0.1)] shadow-[inset_0px_2px_12px_rgba(0,0,0,0.8)] px-6 pr-36 text-sm text-white placeholder-[#666666] focus:outline-none focus:border-transparent transition-all disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={status === "loading" || !email}
        className="absolute right-1.5 top-1.5 bottom-1.5 flex items-center justify-center px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-100 active:scale-95 transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed group/btn"
      >
        {status === "loading" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            Join Waitlist
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
