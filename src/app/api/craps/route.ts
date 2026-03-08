import { NextRequest, NextResponse } from "next/server";
import { Worker } from "worker_threads";
import path from "path";

const THREE_SECONDS_IN_MS = 3000;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const games = Number(searchParams.get("games"));

  if (!Number.isInteger(games) || games <= 0) {
    return NextResponse.json(
      { error: "games must be a positive integer" },
      { status: 400 },
    );
  }

  try {
    const results = await new Promise((resolve, reject) => {
      let didTimeout = false;

      const worker = new Worker(
        path.resolve(process.cwd(), ".worker/crapsWorker.js"),
        {
          workerData: { games },
        },
      );

      const timeoutId = setTimeout(() => {
        didTimeout = true;
        worker.terminate();
        reject(new Error("Simulation timed out"));
      }, THREE_SECONDS_IN_MS);

      worker.once("message", (message) => {
        clearTimeout(timeoutId);
        resolve(message);
      });

      worker.once("error", (error) => {
        clearTimeout(timeoutId);
        reject(error);
      });

      worker.once("exit", (code) => {
        clearTimeout(timeoutId);

        if (didTimeout) return;
        if (code !== 0) {
          reject(new Error(`Worker stopped with exit code ${code}`));
        }
      });
    });

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error running simulation:", error);

    if (error instanceof Error && error.message === "Simulation timed out") {
      return NextResponse.json(
        { error: "Simulation took too long. Try fewer games." },
        { status: 408 },
      );
    }

    return NextResponse.json(
      { error: "Failed to run simulation." },
      { status: 500 },
    );
  }
}
