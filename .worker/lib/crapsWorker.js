"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const worker_threads_1 = require("worker_threads");
const craps_1 = require("./craps");
const results = (0, craps_1.simulateCraps)(worker_threads_1.workerData.games);
worker_threads_1.parentPort?.postMessage(results);
