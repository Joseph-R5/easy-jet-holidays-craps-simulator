import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = "http://localhost:3000";

const TEN_GAMES = 10;
const HUNDRED_THOUSAND_GAMES = 100000;
const HUNDRED_MILLION_GAMES = 100000000;

const SUCCESS_STATUS = 200;
const TIMEOUT_STATUS = 408;

export const options = {
  scenarios: {
    small_input_smoke: {
      executor: "constant-vus",
      vus: 2,
      duration: "5s",
      exec: "smallInputSmoke",
    },
    medium_input_load: {
      executor: "constant-vus",
      vus: 5,
      duration: "10s",
      exec: "mediumInputLoad",
      startTime: "5s",
    },
    large_input_timeout: {
      executor: "constant-vus",
      vus: 1,
      duration: "5s",
      exec: "largeInputTimeout",
      startTime: "15s",
    },
    mixed_inputs: {
      executor: "ramping-vus",
      stages: [
        { duration: "5s", target: 2 },
        { duration: "10s", target: 6 },
        { duration: "5s", target: 0 },
      ],
      exec: "mixedInputs",
      startTime: "20s",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.10"],
    http_req_duration: ["p(95)<4000"],
  },
};

function runRequest(games: number, expectedStatuses: number[]) {
  const response = http.get(`${BASE_URL}/api/craps?games=${games}`);

  check(response, {
    [`games=${games} returned expected status`]: (r) =>
      expectedStatuses.includes(r.status),
    [`games=${games} returned json`]: (r) =>
      r.headers["Content-Type"]?.includes("application/json") ?? false,
  });

  return response;
}

export function smallInputSmoke() {
  runRequest(TEN_GAMES, [SUCCESS_STATUS]);
  sleep(1);
}

export function mediumInputLoad() {
  runRequest(HUNDRED_THOUSAND_GAMES, [SUCCESS_STATUS]);
  sleep(1);
}

export function largeInputTimeout() {
  runRequest(HUNDRED_MILLION_GAMES, [SUCCESS_STATUS, TIMEOUT_STATUS]);
  sleep(1);
}

export function mixedInputs() {
  const inputs = [TEN_GAMES, HUNDRED_THOUSAND_GAMES, HUNDRED_MILLION_GAMES];
  const games = inputs[Math.floor(Math.random() * inputs.length)];

  const expectedStatuses =
    games === HUNDRED_MILLION_GAMES
      ? [SUCCESS_STATUS, TIMEOUT_STATUS]
      : [SUCCESS_STATUS];

  runRequest(games, expectedStatuses);
  sleep(1);
}
