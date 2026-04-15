import { type Locator, type Page } from "@playwright/test";

export default class LoginPage {
  page: Page;
  signInButton: Locator;
  userName: Locator;
  password: Locator;
  loginToast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInButton = page.locator("input#login");
    this.userName = page.locator("input#userEmail");
    this.password = page.locator("input#userPassword");
    this.loginToast = page.locator("div#toast-container");
  }

  async goTo(): Promise<void> {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }

  async validLogin(username: string, password: string): Promise<void> {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.loginToast.textContent();
  }

  async getToastMessage(): Promise<String | null> {
    await this.loginToast.first().waitFor();
    return await this.loginToast.textContent();
  }
}
