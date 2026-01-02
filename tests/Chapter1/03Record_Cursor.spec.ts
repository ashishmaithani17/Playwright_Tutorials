import { test, expect } from "@playwright/test";

test("Record Cursor Test", async ({ page }) => {
  // track the page that contains the product details (may open in a new tab)
  let productPage = page;
  // currentPage tracks which page/tab we're interacting with (may change when links open new tabs)
  let currentPage = page;

  async function findPageWithPath(pathFragment: string, timeout = 3000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      for (const p of page.context().pages()) {
        try {
          if (p.url().includes(pathFragment)) return p;
        } catch {
          // ignore closed pages
        }
      }
      await new Promise((r) => setTimeout(r, 200));
    }
    return null;
  }
  // Navigate to the SSR staging client URL

  await test.step("Open the SSR site", async () => {
    test.slow();
    await page.goto("https://ssr-staging-client.azurewebsites.net", {
      waitUntil: "domcontentloaded",
    });
  });

  // open the Products page
  await test.step("Open the Products page", async () => {
    test.slow();
    await page.getByRole("link", { name: "Shop / Start designing " }).click();
    const productsPage = (await findPageWithPath("/products")) || page;
    currentPage = productsPage;
    await expect(currentPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net/products"
    );
  });

  // open the Login page
  await test.step("Open the Login page", async () => {
    test.slow();
    await currentPage.getByRole("link", { name: "Login" }).click();
    const loginPage = (await findPageWithPath("/auth/login")) || currentPage;
    currentPage = loginPage;
    await expect(currentPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net/auth/login"
    );
  });

  //Login a user
  await test.step("Login a user", async () => {
    await currentPage
      .getByRole("textbox", { name: "Email Address" })
      .fill("hrx@yopmail.com");
    await currentPage.getByRole("textbox", { name: "Password" }).click();
    await currentPage.getByRole("textbox", { name: "Password" }).fill("Pass@123");
    await currentPage.getByRole("button", { name: "Login" }).click();
    const homePage = (await findPageWithPath("/")) || currentPage;
    currentPage = homePage;
    await expect(currentPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net"
    );
  });

  // open the product
  await test.step("open the product", async () => {
    test.slow();
    await currentPage.getByRole("link", { name: "Shop / Start designing " }).click();
    const productsPage = (await findPageWithPath("/products")) || currentPage;
    currentPage = productsPage;
    await expect(currentPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net/products"
    );
    const [newPage] = await Promise.all([
      page.context().waitForEvent("page"), // wait for new tab
      currentPage.getByRole("heading", { name: "basketball jersey" }).click(), // click the product
    ]);

    // wait for the new tab to load
    await newPage.waitForLoadState();

    // assign to shared productPage so later steps interact with the correct tab
    productPage = newPage;

    // assert on the new tab
    await expect(productPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net/product/basketball-jersey"
    );
  });

  // Add the product to cart and palce order
  await test.step("Add the product to cart", async () => {
    test.slow();
    const sizeInput = await productPage.getByRole("spinbutton", { name: "M", exact: true });
    await sizeInput.click({ force: true });
    await sizeInput.fill("1");
    await productPage.getByRole("button", { name: "Add to Cart" }).click();
    const cartPage = (await findPageWithPath("/cart")) || productPage;
    await expect(cartPage).toHaveURL(
      "https://ssr-staging-client.azurewebsites.net/cart"
    );


  });
});
       