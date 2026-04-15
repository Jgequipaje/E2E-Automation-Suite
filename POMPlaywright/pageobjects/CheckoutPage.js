class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.personalInfo = page.locator(".form__cc").locator(".input.txt");
    this.countryInfo = page.locator("[placeholder*='Country']");
    this.dropdown = page.locator(".ta-results");
    this.optionsCount = page.locator(".ta-results button");
    this.productDiv = page.locator("div li");
    this.viewButton = page.locator(".actions a");
    this.checkOutButton = page.locator("button[type='button']");
    this.userEmail = page.locator(".details__user label");
  }

  async fillUpInfo(country) {
    //Fill Personal Information @ Cart
    await this.personalInfo.nth(1).fill("123");
    await this.personalInfo.nth(2).fill("Jeffrey Equipaje");
    await this.personalInfo.last().fill("rahulshetty");

    // Shipping Info
    await this.countryInfo.pressSequentially("Philippines", { delay: 150 });
    await this.dropdown.waitFor();
    const optionsCount = await this.optionsCount.count();
    console.log(optionsCount);

    for (let i = 0; i < optionsCount; i++) {
      const dropdownText = (
        await this.optionsCount.nth(i).locator("span").innerText()
      ).trim();
      if (dropdownText.toLowerCase() === "philippines") {
        console.log(dropdownText);
        await this.optionsCount.nth(i).click();
        break;
      }
    }
  }

  async validateProduct() {
    await this.productDiv.first().waitFor();
  }

  async getProductVisibility(productName) {
    return await this.page.locator(`h3:has-text('${productName}')`).isVisible();
  }

  async checkOut() {
    await this.checkOutButton.last().click();
  }

  async checkUserEmail() {
    return this.userEmail.first();
  }

  async viewCheckedOut() {
    await this.viewButton.click();
  }
}

module.exports = CheckoutPage;
