import http from "k6/http";
import { sleep } from "k6";
import { BASE_URL, COMMON_HEADERS } from "../utils/constants.js";
import { assertResponse } from "../utils/helpers.js";

/**
 * Scenario: Update Service Provider Account
 * PUT /api/v2/write
 */
export const updateAccount = () => {
  const url = `${BASE_URL}/api/v2/write?hl=en`;

  const payload = JSON.stringify({
    model: "service.provider",
    with_context: {},
    with_company: 1,
    ids: [5],
    values: {
      state: "done",
      type: "person",
      name: "Ramzan 9000",
      street: "Hermiankatu 6-8D, 33720, Tampere",
      street2: null,
      city: "Tampere",
      zip: "33720",
      phone: "0504869000",
      fax: "0504869000",
      mobile: "0504869000",
      email: "ramzan@900.com",
      website: null,
      image: null,
      note: null,
      ref_id: "3a013ab9-4b74-406b-b527-7772d604a2d8",
      business_id: null,
      service_provider_type_id: null,
      platform_commission_percentage: null,
    },
  });

  const res = http.put(url, payload, { headers: COMMON_HEADERS });

  assertResponse(res, "update-account");

  sleep(1);
};
