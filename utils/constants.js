const requireEnv = (key) => {
  const value = __ENV[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

export const BASE_URL = __ENV.BASE_URL || "https://entre-odoo-uat.westeurope.cloudapp.azure.com";

export const COMMON_HEADERS = {
  "Content-Type": "application/json; charset=UTF-8",
  Accept: "application/json",
  "app-version": "1.0.1",
  "build-number": "10112",
  "platform-name": "android",
  "user-agent": "sdk_gphone16k_arm64 REL Google",
  "user-id": __ENV.USER_ID || "81",
  Authorization: `Basic ${requireEnv("AUTH_TOKEN")}`,
  lat: "23.78371",
  lng: "90.34418",
  database: __ENV.DATABASE || "entre-uat",
};

export const FORM_HEADERS = {
  ...COMMON_HEADERS,
  "Content-Type": "application/x-www-form-urlencoded",
};
