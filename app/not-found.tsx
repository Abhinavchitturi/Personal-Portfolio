import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-4 text-center">
      <div className="hairline-grid mask-fade-b absolute inset-0 opacity-50" />
      <div className="absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/20 blur-[140px]" />
      <div className="relative">
        <p className="text-[30vw] font-semibold leading-none tracking-[-0.08em] md:text-[18vw]">
          4<span className="font-serif font-normal italic text-volt">0</span>4
        </p>
        <p className="mt-4 text-lg text-mute">This page wandered off. Let&apos;s get you back.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-fg px-7 py-4 font-medium text-ink transition hover:bg-volt">
          Take me home →
        </Link>
      </div>
    </main>
  );
}
