# EasyJet Holidays Craps Simulation

Created by **Joseph Rullan**

LinkedIn:  
https://linkedin.com/in/josephrullan

This project is a web application that simulates a configurable number of **Craps games** and displays statistics such as win rate, roll distribution, and game outcomes.

---

# Table of Contents

- [How to Play Craps](#how-to-play-craps)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Demo](#demo)
- [How to Run the Application](#how-to-run-the-application)
  - [Running with Docker](#running-with-docker)
  - [Running Locally](#running-locally)
- [Architecture Overview](#architecture-overview)
- [Implementation Details](#implementation-details)
  - [Simulation Logic](#simulation-logic)
  - [Worker Threads for Performance](#worker-threads-for-performance)
  - [Timeout Protection](#timeout-protection)
- [Accessibility](#accessibility)
- [Tests](#tests)
  - [Running Unit Tests](#running-unit-tests)
  - [Load Tests](#load-tests)
  - [Load Test Results](#load-test-results)

---

# How to Play Craps

Each game the **shooter rolls two dice**.

- If the dice total **2, 3, or 12**, the shooter **loses immediately**.
- If the dice total **7 or 11**, the shooter **wins immediately**.
- If the dice total **4, 5, 6, 8, 9, or 10**, that value becomes the **point**.

The shooter then continues rolling until:

- The **point is rolled again → win**
- A **7 is rolled → loss**

---

# Tech Stack

This project uses:

- **Next.js**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React**
- **Node.js Worker Threads**
- **Jest**
- **K6**

---

# Features

- Responsive and accessible UI
- Graceful loading and error states
- Support for large simulations using worker threads
- Timeout protection for long-running simulations

![Successful simulation](public/images/assets/screenshots/happypath.png)
![Error state](public/images/assets/screenshots/unhappypath.png)

---

# Demo

Demo video of the Craps simulator:

[Watch Demo](public/images/assets/screenshots/crapsdemo.mp4)

---

# How to Run the Application

## Running with Docker

The application can also be run using Docker.

### Build the Docker Image

```bash
docker build -t craps-simulator .
```

### Run the Container

```bash
docker run -p 3000:3000 craps-simulator
```

The application will then be available at:

```
http://localhost:3000
```

---

## Running Locally

This project requires **Node.js 20.19.0 or newer**.

If you use `nvm`, you can automatically switch to the correct version:

```bash
nvm use
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open the application in your browser:

```
http://localhost:3000
```

---

# Architecture Overview

The application consists of three main components:

- A **Next.js frontend** that allows users to configure and run simulations
- A **Next.js API route** responsible for orchestrating simulation requests
- A **Node.js Worker Thread** that performs the CPU-intensive simulation

The worker thread isolates the simulation from the main event loop, ensuring the server remains responsive even when large simulations are executed.

---

# Implementation Details

## Simulation Logic

The simulation follows the Craps rules described above.

For each game, the dice are rolled until either:

- The player **wins by rolling the point**
- The player **loses by rolling a 7**

Each roll is recorded so the simulator can compute:

- roll distribution
- win/loss outcomes
- statistical aggregates across all games

---

## Worker Threads for Performance

Simulating a large number of games is **CPU-intensive** and could block the main server thread if executed directly within the API route.

To prevent this:

- The simulation runs inside a **Node.js Worker Thread**
- The API route spawns a worker thread to execute the simulation
- The main request thread remains responsive while the worker performs the computation

This architecture allows the application to handle large simulations without freezing the server or degrading user experience.

---

## Timeout Protection

Large simulations could potentially run for an extended period of time.

To protect the server and maintain a good user experience:

- Worker threads are automatically **terminated after 3 seconds**
- If the timeout is reached, the API returns an error response
- The UI displays a clear message prompting the user to try a smaller number of games

This prevents extremely large simulations from consuming excessive CPU resources and degrading server responsiveness.

---

# Accessibility

Accessibility considerations included:

- Semantic HTML for structured content
- Screen reader labels for form inputs
- Accessible error messaging
- Disabled states during loading
- Responsive layouts for smaller devices

---

# Tests

## Running Unit Tests

```bash
npm test
```

---

## Load Tests

Because the simulation endpoint is CPU-intensive, basic load testing was performed using **k6** to evaluate behaviour under different request patterns.

Load tests simulate multiple scenarios:

- Small simulations to validate fast response paths
- Medium simulations to simulate normal usage
- Large simulations to ensure timeout protection works correctly
- Mixed workloads with concurrent users

### Running the Load Tests

Ensure the application is running locally:

```bash
npm run dev
```

Then run the load test in a separate terminal:

```bash
k6 run performance/craps-load-test.js
```

---

## Load Test Results

Load testing was executed using **k6** against the simulation endpoint.

Test scenarios included:

- **Small simulations** (10 games)
- **Medium simulations** (100,000 games)
- **Large simulations** (100,000,000 games – designed to trigger timeout protection)
- **Mixed workloads** with concurrent users

### Performance Metrics

| Metric                   | Result     |
| ------------------------ | ---------- |
| Average request duration | **518ms**  |
| Median request duration  | **47.9ms** |
| Minimum request duration | **15ms**   |
| Maximum request duration | **3.01s**  |
| 95th percentile latency  | **3s**     |

Successful responses returned significantly faster:

| Metric                      | Result      |
| --------------------------- | ----------- |
| Average successful response | **59.97ms** |
| Median successful response  | **46.5ms**  |
| 95th percentile             | **61.29ms** |

### Timeout Behaviour

| Metric          | Result                           |
| --------------- | -------------------------------- |
| Failed requests | **15.55%**                       |
| Cause           | Worker thread timeout protection |

Large simulation requests intentionally exceeded the **3-second worker timeout**, causing those requests to fail as expected. This confirms that the safeguard successfully prevents excessive CPU consumption.

---

### Summary

The load tests demonstrate:

- Fast response times for realistic simulation sizes
- Stable behaviour under concurrent workloads
- Correct enforcement of worker thread timeout protection
- Consistent API responses across all tested scenarios
