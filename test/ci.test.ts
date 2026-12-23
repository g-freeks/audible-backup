import { describe, it } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";

/**
 * The browser-test job runs inside Playwright's Docker image, whose browsers
 * are built for one playwright-core version. If package-lock.json moves on
 * without the image tag, playwright-core looks for browser builds the image
 * does not have and every UI test fails to launch.
 */

const ROOT = path.resolve(import.meta.dirname, "..");

describe("ci workflow", () => {
  it("runs browser tests in the Playwright image matching playwright-core", () => {
    const lock = JSON.parse(fs.readFileSync(path.join(ROOT, "package-lock.json"), "utf8"));
    const version = lock.packages["node_modules/playwright-core"].version;
    const workflow = fs.readFileSync(path.join(ROOT, ".github/workflows/test.yml"), "utf8");
    const tags = [...workflow.matchAll(/mcr\.microsoft\.com\/playwright:v([\d.]+)-/g)].map((m) => m[1]);
    assert.ok(tags.length > 0, "the ui job should name a Playwright image");
    for (const tag of tags) {
      assert.equal(
        tag,
        version,
        `Playwright image v${tag} does not match playwright-core ${version}; update .github/workflows/test.yml`,
      );
    }
  });
});
