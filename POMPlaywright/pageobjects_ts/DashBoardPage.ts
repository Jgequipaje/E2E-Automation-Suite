import { type Locator, type Page } from "@playwright/test";

export class DashboardPage {
  page: Page;
  products: Locator;
  productsTexts: Locator;
  cart: Locator;
  constructor(page: Page) {
    this.page = page;
    this.products = page.locator(".card-body");
    this.productsTexts = page.locator(".card-body b");
    this.cart = page.locator(".btn.btn-custom[routerlink='/dashboard/cart']");
  }

  async searchProductAddCart(productName: string): Promise<void> {
    await this.productsTexts.last().waitFor();

    console.log(
      `First Element is: ${await this.productsTexts.first().textContent()}`,
    );
    const allTitles = await this.products.allTextContents();
    console.log(allTitles);

    const count = await this.products.count();

    for (let i = 0; i < count; i++) {
      if (
        (await this.products.nth(i).locator("b").textContent()) === productName
      ) {
        console.log(
          `This is the product you want! ${await this.products.nth(i).locator("b").textContent()}`,
        );
        await this.products.nth(i).locator("button:last-child").click();
        break;
      }
    }
  }

  async navigateToCart(): Promise<void> {
    await this.cart.click();
  }
}
