import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-4">
      <div className="hairline-grid mask-fade-b absolute inset-0 opacity-60" />
      <div className="absolute left-1/2 top-1/3 size-[480px] -translate-x-1/2 rounded-full bg-iris/25 blur-[120px]" />
      <div className="relative w-full max-w-sm rounded-3xl glass p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Private</p>
        <h1 className="mt-2 font-serif text-4xl italic">Control room</h1>
        <p className="mt-2 text-sm text-mute">Sign in to edit everything on your site.</p>
        <LoginForm />
      </div>
    </main>
  );
}
