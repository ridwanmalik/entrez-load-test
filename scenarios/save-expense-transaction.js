import http from "k6/http";
import { sleep } from "k6";
import { BASE_URL, FORM_HEADERS } from "../utils/constants.js";
import { assertResponse, toFormBody } from "../utils/helpers.js";

/**
 * Scenario: Save Expense Transaction
 * POST /api/v1/custom/save_transaction  (transaction_type=expense)
 */
export const saveExpenseTransaction = () => {
  const url = `${BASE_URL}/api/v1/custom/save_transaction?hl=en`;

  const body = toFormBody({
    ref_id: 171,
    transaction_type: "expense",
    journal_type: "stripe",
    order_date: "2026-04-07 22:53:28",
    payment_date: "2026-04-07 16:55:09",
    particulars: "Delivery for Order #OR000365",
    note: "",
    service_provider_ref_id: "90c3b2cb-8b17-4bcc-b795-8d2fd529ea56",
    net_amount: 20.77,
    vat_amount: 0.0,
    vat_percentage: 0.0,
    amount: 20.77,
    receivable_amount_service_provider: 20.77,
    expense_type: 0,
    distance: 10.383999824523926,
    distance_uom: "km",
    distance_rate: 2.0,
  });

  const res = http.post(url, body, { headers: FORM_HEADERS });

  assertResponse(res, "save-expense-transaction");

  sleep(1);
};
