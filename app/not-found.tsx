import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-28 text-center">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B665E]">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-[#111111] mt-2">
        Page not found
      </h1>
      <p className="text-sm text-[#6B665E] mt-3">
        The garment or page you are looking for is no longer available.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 px-8 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors"
      >
        Return to Shop
      </Link>
    </div>
  );
}
