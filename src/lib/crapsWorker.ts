import { parentPort, workerData } from "worker_threads";
import { simulateCraps } from "./craps";

const results = simulateCraps(workerData.games);
parentPort?.postMessage(results);
