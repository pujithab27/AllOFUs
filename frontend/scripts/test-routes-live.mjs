import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { emptyData } from "../lib/api.js";
import { retiredWorkspaceDestination } from "../lib/workspaceRoutes.js";

const origin = process.argv[2] || "http://localhost:5175";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const sections = {
  donor: ["", "profile", "give", "requirements", "items", "impact", "matches", "notifications"],
  admin: ["", "approvals", "donors", "ngos", "donations", "requests", "tracking", "settings"],
  ngo: ["", "available", "create", "requests", "matches", "notifications", "profile"],
};
const retired = {
  donor: ["ngos", "campaigns", "donations", "saved", "settings", "nearby"],
  admin: ["campaigns", "reports", "verification"],
  ngo: ["campaigns", "donations", "settings", "verification", "nearby"],
};
const browser = await chromium.launch();
let count = 0;
try {
  const page = await browser.newPage({ baseURL: origin });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(8000);
  async function check(path, selector, destination = path) {
    const response = await page.goto(path);
    assert.equal(response.status(), 200, path);
    await page.waitForURL(new URL(destination, origin).href);
    await page.locator(selector).first().waitFor({state:"visible"});
    assert.equal(await page.getByText("Something went wrong while opening this page.", {exact:false}).count(), 0, path);
    assert.deepEqual(errors, [], path);
    count++;
  }
  for (const path of ["/", "/about", "/contact", "/how-it-works", "/terms", "/privacy", "/login", "/register", "/ngos", "/ngo/login", "/ngo/signup", "/donor/login", "/donor/signup", "/admin/login"]) {
    await check(path, "h1");
  }
  await check("/ngos/missing%40example.org", "h3");
  await check("/donations/missing", "h1");
  await check("/unknown-route", "h1");
  await check("/campaigns/1", "h1", "/ngos");
  for (const [role, pages] of Object.entries(sections)) {
    const session = {role, name: "Sample User", email: role + "@example.org", status: "Approved"};
    await page.route("**/api/state/**", route => route.fulfill({json: {
      session, data: {...emptyData, users: [session], ngos: role === "ngo" ? [session] : []},
    }}));
    for (const section of pages) {
      await check("/dashboard/" + role + (section ? "/" + section : ""), "#workspace-content h1");
    }
    for (const section of retired[role]) {
      const filters = { category: "Food", query: "QA" };
      const destination = retiredWorkspaceDestination(role, section, filters);
      await check("/dashboard/" + role + "/" + section + "?category=Food&query=QA", "#workspace-content h1", destination);
    }
    await page.unroute("**/api/state/**");
  }
  console.log(count + " browser route checks passed.");
} finally {
  await browser.close();
}
