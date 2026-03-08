import { CrapsSimulationResult } from "@/types/Craps";

export default function Results({
  results,
}: {
  results: CrapsSimulationResult;
}) {
  const rows = [
    { label: "Total games simulated", value: results.totalGames },
    {
      label: "Average rolls per game",
      value: results.averageRollsPerGame.toFixed(2),
    },
    { label: "Highest rolls in a game", value: results.highestNumberOfRolls },
    { label: "Lowest rolls in a game", value: results.lowestNumberOfRolls },
    { label: "Most common roll", value: results.mostCommonRoll },
    {
      label: "Wins",
      value: results.numberOfWins,
    },
    {
      label: "Losses",
      value: results.numberOfLosses,
    },
    {
      label: "Winning percentage",
      value: `${results.averageWinningPercentage.toFixed(2)}%`,
      highlight: true,
    },
  ];

  return (
    <section
      aria-labelledby="results-heading"
      className="mt-10 w-full max-w-5xl rounded-lg border border-orange-200 bg-orange-50"
    >
      <div className="border-b border-orange-200 px-5 py-4 sm:px-6">
        <h2
          id="results-heading"
          className="text-2xl font-semibold text-zinc-900"
        >
          Simulation Results
        </h2>
      </div>

      <div className="p-4 sm:p-5">
        <div className="overflow-x-auto rounded-md border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full border-collapse">
            <caption className="sr-only">
              Craps simulation results summary
            </caption>

            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-zinc-200 last:border-b-0"
                >
                  <th
                    scope="row"
                    className="px-4 py-3 text-left text-sm font-medium text-zinc-700 sm:px-6"
                  >
                    <div className="flex items-center gap-2">{row.label}</div>
                  </th>

                  <td
                    className={`px-4 py-3 text-right text-sm sm:px-6 ${
                      row.highlight
                        ? "font-semibold text-orange-600"
                        : "text-zinc-900"
                    }`}
                  >
                    {typeof row.value === "number"
                      ? row.value.toLocaleString()
                      : row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
