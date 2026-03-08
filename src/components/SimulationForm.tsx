"use client";

import { useState } from "react";
import { CrapsSimulationResult } from "@/types/Craps";

export default function SimulationForm({
  onResults,
}: {
  onResults: (results: CrapsSimulationResult) => void;
}) {
  const [games, setGames] = useState<number | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<boolean>(false);

  const gamesNumber = Number(games);
  const isInvalid =
    games === undefined || !Number.isSafeInteger(games) || games <= 0;

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isInvalid || isLoading) return;

    try {
      setIsLoading(true);
      setError(false);

      const response = await fetch(`/api/craps?games=${gamesNumber}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      onResults(data);
    } catch (err) {
      console.error("Error fetching simulation results:", err);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-4 flex w-full flex-col items-center">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <label htmlFor="games" className="sr-only">
          Number of games
        </label>

        <input
          id="games"
          type="number"
          placeholder="Number of games"
          min={1}
          value={games ?? ""}
          disabled={isLoading}
          onChange={(e) =>
            setGames(e.target.value ? Number(e.target.value) : undefined)
          }
          aria-invalid={!!error}
          aria-describedby={error ? "simulation-error" : undefined}
          className="w-full rounded-md border border-zinc-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-48"
        />

        <button
          type="submit"
          disabled={isInvalid || isLoading}
          className="w-full rounded-md bg-orange-600 px-5 py-2 font-medium text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-48"
        >
          {isLoading ? "Simulating..." : "Simulate"}
        </button>
      </form>

      {error && (
        <p
          id="simulation-error"
          role="alert"
          className="mt-3 text-sm text-red-600"
        >
          Failed to run simulation. Try using a smaller number of games.
        </p>
      )}
    </div>
  );
}
