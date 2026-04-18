import { check } from "k6";
import { Rate, Trend } from "k6/metrics";

export const errorRate = new Rate("errors");
export const responseTime = new Trend("response_time_ms", true);

/**
 * Assert a k6 HTTP response and track error/latency metrics.
 * @param {import("k6/http").RefinedResponse} res
 * @param {string} tag - Label used in check names
 * @param {number} [expectedStatus=200]
 */
export const assertResponse = (res, tag, expectedStatus = 200) => {
  const ok = check(res, {
    [`${tag} status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`${tag} has body`]: (r) => r.body && r.body.length > 0,
  });

  errorRate.add(!ok);
  responseTime.add(res.timings.duration);

  return ok;
};

/**
 * Build a URL-encoded form body string from a plain object.
 * @param {Record<string, string | number | null | undefined>} params
 * @returns {string}
 */
export const toFormBody = (params) =>
  Object.entries(params)
    .map(
      ([k, v]) =>
        `${encodeURIComponent(k)}=${encodeURIComponent(v == null ? "" : v)}`
    )
    .join("&");
