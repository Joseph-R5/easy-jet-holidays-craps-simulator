"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_worker_threads_1 = require("node:worker_threads");
const craps_1 = require("./craps");
const results = (0, craps_1.simulateCraps)(node_worker_threads_1.workerData.games);
node_worker_threads_1.parentPort?.postMessage(results);
