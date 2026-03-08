import { GET } from "@/app/api/craps/route";
import { Worker } from "worker_threads";

jest.mock("worker_threads");

describe("Given the GET /api/craps endpoint", () => {
  it("returns 400 when games is missing", async () => {
    const request = {
      nextUrl: {
        searchParams: new URLSearchParams(),
      },
    } as never;

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toEqual({
      error: "games must be a positive integer",
    });
  });

  it("returns 400 when games <= 0", async () => {
    const request = {
      nextUrl: {
        searchParams: new URLSearchParams("games=0"),
      },
    } as never;

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toEqual({
      error: "games must be a positive integer",
    });
  });

  it("returns 400 when games is not an integer", async () => {
    const request = {
      nextUrl: {
        searchParams: new URLSearchParams("games=abc"),
      },
    } as never;

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toEqual({
      error: "games must be a positive integer",
    });
  });

  it("returns 408 when the worker times out", async () => {
    jest.useFakeTimers();

    const mockWorker = {
      once: jest.fn(),
      terminate: jest.fn(),
    };

    (Worker as unknown as jest.Mock).mockImplementation(() => mockWorker);

    const request = {
      nextUrl: {
        searchParams: new URLSearchParams("games=1000000000000000"),
      },
    } as never;

    const promise = GET(request);

    jest.advanceTimersByTime(3000);

    const response = await promise;
    const body = await response.json();

    expect(response.status).toBe(408);
    expect(body).toEqual({
      error: "Simulation took too long. Try fewer games.",
    });

    jest.useRealTimers();
  });
});
