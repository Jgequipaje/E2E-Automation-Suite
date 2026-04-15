import { test as base, expect } from "@playwright/test";

export interface TestData {
  userName: string;
  password: string;
  productName: string;
  country: string;
}

export const customTest = base.extend<{
  testDataForOrder: TestData;
}>({
  testDataForOrder: {
    userName: "emailjeff@example.com",
    password: "Taylorswift02!",
    productName: "ZARA COAT 3",
    country: "Philippines",
  },
});

export { expect };
