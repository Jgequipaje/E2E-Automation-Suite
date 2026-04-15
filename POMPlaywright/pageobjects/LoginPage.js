class LoginPage {
  constructor(page) {
    this.page = page;
    this.signInButton = page.locator("input#login");
    this.userName = page.locator("input#userEmail");
    this.password = page.locator("input#userPassword");
    this.loginToast = page.locator("div#toast-container");
  }

  async goTo() {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }

  async validLogin(username, password) {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.loginToast.textContent();
  }

  async getToastMessage() {
    await this.loginToast.first().waitFor();
    return await this.loginToast.textContent();
  }
}

module.exports = LoginPage;
