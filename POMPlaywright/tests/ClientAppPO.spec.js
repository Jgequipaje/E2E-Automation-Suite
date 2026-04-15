import { test } from "@playwright/test";
import { customTest, expect } from "../utils/test-base";
const POManager = require("../pageobjects/POManager");

const dataSet = JSON.parse(
  JSON.stringify(require("../utils/placeorderTestData.json"))
);

for (const data of dataSet) {
  test(`@Web Client App Test ${data.productName}`, async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    // Login
    await loginPage.goTo();
    await loginPage.validLogin(data.userName, data.password);

    // Dashboard
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    // Checkout
    const checkOutPage = poManager.getCheckoutPage();
    await checkOutPage.validateProduct();
    const isProductVisibleCheckout = await checkOutPage.getProductVisibility(data.productName);
    expect(isProductVisibleCheckout).toBeTruthy();
    await checkOutPage.checkOut();
    await checkOutPage.fillUpInfo(data.country);
    const isUserNameEmailCorrect = await checkOutPage.checkUserEmail();
    expect(isUserNameEmailCorrect).toHaveText(data.userName);
    await checkOutPage.viewCheckedOut();

    // Thank you page
    await page.locator(".hero-primary").waitFor();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const rawOrderId = await page.locator(".em-spacer-1 .ng-star-inserted").innerText();
    const orderId = rawOrderId.split(" ")[1];

    // Order History
    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.locator("table th[scope='row']").last().waitFor();

    const rowCount = await page.locator("table th[scope='row']").count();
    for (let i = 0; i < rowCount; i++) {
      const previousOrders = page.locator("table .ng-star-inserted");
      if ((await previousOrders.nth(i).locator("th[scope='row']").innerText()) === orderId) {
        await previousOrders.nth(i).locator(".btn").first().click();
        break;
      }
    }

    await expect(page.locator(".email-container .col-text.-main")).toHaveText(`${orderId}`);
  });
}

customTest("@Web Client App Login (Fixture)", async ({ page, testDataForOrder }) => {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPage();

  await loginPage.goTo();
  await loginPage.validLogin(testDataForOrder.userName, testDataForOrder.password);

  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(testDataForOrder.productName);
  await dashboardPage.navigateToCart();

  const checkOutPage = poManager.getCheckoutPage();
  await checkOutPage.validateProduct();
  const isProductVisible = await checkOutPage.getProductVisibility(testDataForOrder.productName);
  expect(isProductVisible).toBeTruthy();
  await checkOutPage.checkOut();
});
