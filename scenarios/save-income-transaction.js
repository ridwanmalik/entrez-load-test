import http from "k6/http";
import { sleep } from "k6";
import { BASE_URL, FORM_HEADERS } from "../utils/constants.js";
import { assertResponse, toFormBody } from "../utils/helpers.js";

/**
 * Scenario: Save Income Transaction
 * POST /api/v1/custom/save_transaction  (transaction_type=income)
 */
export const saveIncomeTransaction = () => {
  const url = `${BASE_URL}/api/v1/custom/save_transaction?hl=en`;

  const body = toFormBody({
    ref_id: 396,
    payment_intent_id: "pi_3TKDQyEKEazjBcyl0lFRvz67",
    order_id: "OR000396",
    service_provider_ref_id: "f1bcff74-0263-4c3a-8851-28b2de773172",
    service_partner_ref_id: "4ba750b9-c99a-408c-8a84-7ea14f124a43",
    transaction_type: "income",
    journal_type: "stripe",
    order_date: "2026-04-09 13:55:20",
    payment_date: "2026-04-09 13:55:20",
    particulars: "",
    note: "",
    net_amount: 4.39,
    vat_amount: 1.12,
    vat_percentage: 25.5,
    amount: 5.51,
    platform_commission_percentage: 2.0,
    platform_commission_net_amount: 0.11,
    platform_commission_vat_amount: 0.03,
    platform_commission_vat_percentage: 25.5,
    platform_commission_amount: 0.14,
    payment_gateway_commission_amount: 1.39,
    amount_company: 1.65,
    receivable_amount_company: 1.65,
    receivable_amount_service_provider: 5.37,
    receivable_amount_service_partner: 27.98,
    photo_link: "",
    expense_type: "",
  });

  const res = http.post(url, body, { headers: FORM_HEADERS });

  assertResponse(res, "save-income-transaction");

  sleep(1);
};
