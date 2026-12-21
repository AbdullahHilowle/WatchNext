import { Landscape } from '@/components/landscape';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center gap-8 px-6 py-12 sm:gap-12 sm:px-12">
      <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 28"
          className="w-8 fill-[#ff986e]"
        >
          <path d="M2 2 19 14 2 26ZM18 2 31 14 18 26Z" />
        </svg>
        WatchNext
      </div>
      <Landscape />
      <div>
        <p className="mb-4 text-sm font-bold tracking-[0.16em] text-[#ffab86] uppercase">
          Coming soon
        </p>
        <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-balance sm:text-7xl">
          What will you watch next?
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c3cdd7]">
          Start with a title you love. Find movies, anime and TV shows that
          share what you loved about it.
        </p>
      </div>
    </main>
  );
}
