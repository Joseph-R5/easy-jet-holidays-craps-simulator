"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import SimulationForm from "@/components/SimulationForm";
import { CrapsSimulationResult } from "@/types/Craps";

export default function Home() {
  const [results, setResults] = useState<CrapsSimulationResult | null>(null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center px-16 py-32">
        <Hero />
        <SimulationForm onResults={setResults} />
        {results && <Results results={results} />}
      </main>
    </div>
  );
}
