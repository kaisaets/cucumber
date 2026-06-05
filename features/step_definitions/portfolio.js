const { Given, When, Then, Before, After } = require("@cucumber/cucumber");
const puppeteer = require("puppeteer");
const assert = require("assert");

let browser;
let page;
let newPage;

Before(async () => {
  browser = await puppeteer.launch({
    headless: false,
  });

  page = await browser.newPage();
});

After(async () => {
  await browser.close();
});

Given("I am on the portfolio homepage", async function () {
  await page.goto("https://vso24ets.ita.voco.ee/", {
    waitUntil: "networkidle2",
  });
});

Then("the introduction section should be visible", async function () {
  const body = await page.$("body");
  assert(body);
});

When("I click the Projects navigation link", async function () {
  await page.click('a[href="#projects"]');
});

Then("the projects section should be visible", async function () {
  await page.waitForSelector("#projects");
});

When("I click the GitHub link", async function () {
  const links = await page.$$('a[href*="github"]');

  [newPage] = await Promise.all([
    new Promise((resolve) =>
      browser.once("targetcreated", (target) => resolve(target.page())),
    ),
    links[0].click(),
  ]);

  this.newPage = newPage;
});

Then("the GitHub page should open", async function () {
  const url = newPage.url();

  assert(url.includes("github"));
});
