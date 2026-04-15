import { type Page } from "@playwright/test";
import CheckoutPage from "./CheckoutPage";
import { DashboardPage } from "./DashBoardPage";
import LoginPage from "./LoginPage";

export default class POManager {
  page: Page;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  checkoutPage: CheckoutPage;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }
  getLoginPage() {
    return this.loginPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }
  getCheckoutPage() {
    return this.checkoutPage;
  }
}
