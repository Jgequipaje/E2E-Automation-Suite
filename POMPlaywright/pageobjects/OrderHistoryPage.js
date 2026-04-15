class OrderHistoryPage {
  constructor(page) {
    this.page = page;
    this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    this.orderHistoryLink = page.locator(
      "button[routerlink*='/dashboard/myorders']",
    );
  }

  async verifyOrderOnHistoryPage(orderId) {
    await this.orderHistoryLink.click();
    await this.page.locator("table th[scope='row']").last().waitFor();
    const previousOrdersId = await this.page
      .locator("table th[scope='row']")
      .count();
    console.log(previousOrdersId);
    for (let i = 0; i < previousOrdersId; i++) {
      const previousOrders = this.page.locator("table .ng-star-inserted");
      if (
        (await previousOrders.nth(i).locator("th[scope='row']").innerText()) ===
        orderId
      ) {
        await previousOrders.nth(i).locator(".btn").first().click();
        break;
      }
    }

    const expected = await this.page
      .locator(".email-container .col-text.-main")
      .textContent();

    console.log(expected === orderId);

    console.log(`From Site: ${expected}`);
    console.log(`From OrderId: ${orderId}`);
  }

  async getHeroTitle() {
    return this.page.locator(".hero-primary");
  }

  async getOrderId() {
    return this.orderId.innerText();
  }

  async getOrderIdFromDetails() {
    return this.page.locator(".email-container .col-text.-main");
  }
}

module.exports = OrderHistoryPage;
