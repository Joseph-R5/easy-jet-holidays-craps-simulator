import { Dice5, Plane } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
        <div className="flex items-center gap-3 rounded-full bg-orange-100 px-4 py-2 text-orange-600">
          <Plane size={20} aria-hidden="true" />
          <span className="text-sm font-semibold tracking-wide uppercase">
            EasyJet Holidays
          </span>
        </div>

        <h1 className="text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl md:text-6xl">
          Craps Simulator
        </h1>

        {/* <div
          className="flex items-center gap-2 text-orange-600"
          aria-hidden="true"
        >
          <Dice5 size={24} />
          <Dice5 size={24} className="rotate-12" />
        </div> */}

        <p className="max-w-lg text-base text-zinc-600 sm:text-lg">
          Enter the number of craps games to simulate.
        </p>
      </div>
    </section>
  );
}
