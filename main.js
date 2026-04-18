/**
 * Entrez Food Delivery App — k6 Load Test
 *
 * Scenarios
 * ─────────
 * 1. create-service-provider  POST /api/v2/create
 * 2. update-account           PUT  /api/v2/write
 * 3. save-income-transaction  POST /api/v1/custom/save_transaction (income)
 * 4. save-expense-transaction POST /api/v1/custom/save_transaction (expense)
 *
 * Usage
 * ─────
 * Run all scenarios:
 *   k6 run main.js
 *
 * Run a single scenario by name:
 *   k6 run --env SCENARIO=create-service-provider main.js
 *   k6 run --env SCENARIO=update-account main.js
 *   k6 run --env SCENARIO=save-income-transaction main.js
 *   k6 run --env SCENARIO=save-expense-transaction main.js
 *
 * Override VUs / duration at runtime:
 *   k6 run --vus 20 --duration 60s main.js
 */

import { createServiceProvider } from "./scenarios/create-service-provider.js";
import { updateAccount } from "./scenarios/update-account.js";
import { saveIncomeTransaction } from "./scenarios/save-income-transaction.js";
import { saveExpenseTransaction } from "./scenarios/save-expense-transaction.js";

// ─── Options ────────────────────────────────────────────────────────────────

export const options = {
  scenarios: {
    "create-service-provider": {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "30s", target: 10 }, // ramp up
        { duration: "1m", target: 10 },  // hold
        { duration: "15s", target: 0 },  // ramp down
      ],
      gracefulRampDown: "10s",
      exec: "runCreateServiceProvider",
      tags: { scenario: "create-service-provider" },
    },

    "update-account": {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "30s", target: 10 },
        { duration: "1m", target: 10 },
        { duration: "15s", target: 0 },
      ],
      gracefulRampDown: "10s",
      exec: "runUpdateAccount",
      tags: { scenario: "update-account" },
    },

    "save-income-transaction": {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "30s", target: 10 },
        { duration: "1m", target: 10 },
        { duration: "15s", target: 0 },
      ],
      gracefulRampDown: "10s",
      exec: "runSaveIncomeTransaction",
      tags: { scenario: "save-income-transaction" },
    },

    "save-expense-transaction": {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "30s", target: 10 },
        { duration: "1m", target: 10 },
        { duration: "15s", target: 0 },
      ],
      gracefulRampDown: "10s",
      exec: "runSaveExpenseTransaction",
      tags: { scenario: "save-expense-transaction" },
    },
  },

  thresholds: {
    // Overall HTTP failure rate must stay below 5 %
    http_req_failed: ["rate<0.05"],

    // 95th-percentile response time for every scenario
    "http_req_duration{scenario:create-service-provider}": ["p(95)<3000"],
    "http_req_duration{scenario:update-account}": ["p(95)<3000"],
    "http_req_duration{scenario:save-income-transaction}": ["p(95)<3000"],
    "http_req_duration{scenario:save-expense-transaction}": ["p(95)<3000"],

    // Custom metrics defined in helpers.js
    errors: ["rate<0.05"],
    response_time_ms: ["p(95)<3000"],
  },
};

// ─── Exported exec functions (one per scenario) ──────────────────────────────

export const runCreateServiceProvider = () => {
  // Skip if caller requested a specific scenario that isn't this one
  if (__ENV.SCENARIO && __ENV.SCENARIO !== "create-service-provider") return;
  createServiceProvider();
};

export const runUpdateAccount = () => {
  if (__ENV.SCENARIO && __ENV.SCENARIO !== "update-account") return;
  updateAccount();
};

export const runSaveIncomeTransaction = () => {
  if (__ENV.SCENARIO && __ENV.SCENARIO !== "save-income-transaction") return;
  saveIncomeTransaction();
};

export const runSaveExpenseTransaction = () => {
  if (__ENV.SCENARIO && __ENV.SCENARIO !== "save-expense-transaction") return;
  saveExpenseTransaction();
};

// ─── Default function (required by k6) ───────────────────────────────────────

export default () => {
  // When running with --vus / --duration flags (no named scenarios),
  // all four endpoints are exercised in sequence.
  createServiceProvider();
  updateAccount();
  saveIncomeTransaction();
  saveExpenseTransaction();
};
