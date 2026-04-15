import { test as base, expect } from "@playwright/test";

export const customTest = base.extend({
  testDataForOrder: {
    userName: "emailjeff@example.com",
    password: "Taylorswift02!",
    productName: "ZARA COAT 3",
    country: "Philippines",
  },
});

export { expect };
