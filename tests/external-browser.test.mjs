import assert from "node:assert/strict";
import test from "node:test";

import {
  createLaunchPlan,
  TARGET_URL,
} from "../src/lib/external-browser.ts";

test("iOS Instagram uses Instagram's external browser scheme", () => {
  const plan = createLaunchPlan(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) " +
      "AppleWebKit/605.1.15 Mobile/15E148 Instagram 400.0.0.0",
  );

  assert.equal(plan.kind, "instagram-ios");
  assert.equal(
    plan.url,
    `instagram://extbrowser/?url=${encodeURIComponent(TARGET_URL)}`,
  );
});

test("Android Instagram uses an ACTION_VIEW intent", () => {
  const plan = createLaunchPlan(
    "Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) " +
      "AppleWebKit/537.36 Mobile Safari/537.36 Instagram 400.0.0.0",
  );

  assert.equal(plan.kind, "instagram-android");
  assert.match(plan.url, /^intent:\/\/www\.forbes\.com\/billionaires\//);
  assert.match(plan.url, /action=android\.intent\.action\.VIEW/);
  assert.match(
    plan.url,
    new RegExp(`browser_fallback_url=${encodeURIComponent(TARGET_URL)}`),
  );
});

test("iOS Facebook opens the destination in Safari", () => {
  const plan = createLaunchPlan(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) " +
      "AppleWebKit/605.1.15 Mobile/15E148 [FBAN/FBIOS;FBAV/500.0.0.0]",
  );

  assert.deepEqual(plan, {
    kind: "facebook-ios",
    url: "x-safari-https://www.forbes.com/billionaires/",
  });
});

test("Android Facebook targets Chrome with an ACTION_VIEW intent", () => {
  const plan = createLaunchPlan(
    "Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) " +
      "AppleWebKit/537.36 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/500.0.0.0]",
  );

  assert.equal(plan.kind, "facebook-android");
  assert.match(plan.url, /^intent:\/\/www\.forbes\.com\/billionaires\//);
  assert.match(plan.url, /action=android\.intent\.action\.VIEW/);
  assert.match(plan.url, /package=com\.android\.chrome/);
  assert.match(
    plan.url,
    new RegExp(`browser_fallback_url=${encodeURIComponent(TARGET_URL)}`),
  );
});

test("a regular browser navigates directly to the target URL", () => {
  const plan = createLaunchPlan(
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/140 Safari/537.36",
  );

  assert.deepEqual(plan, {
    kind: "regular-browser",
    url: TARGET_URL,
  });
});
