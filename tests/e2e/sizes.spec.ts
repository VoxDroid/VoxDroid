import { expect, test } from "@playwright/test";
import { EDITIONS } from "../../lib/editions";
import { settle, useEdition } from "./helpers";

/*
 * The pages clip sideways overflow, so a line that runs off a small screen makes no scrollbar and
 * would go unnoticed. This looks for the text itself instead.
 */
const WIDTHS = [320, 390, 600, 768, 1024, 1280];
const PAGES = ["/", "/projects", "/projects/kemonodownloader"];

for (const edition of EDITIONS)
  test(`${edition} keeps its text on the page at every width`, async ({
    page,
    context,
    baseURL,
  }, info) => {
    test.skip(info.project.name !== "desktop", "sets its own sizes");
    await useEdition(context, baseURL!, edition);
    for (const path of PAGES) {
      await page.goto(path);
      await settle(page);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        const off = await page.evaluate(() => {
          const names: string[] = [];
          for (const el of document.querySelectorAll(
            "h1, h2, h3, h4, main dd, main dt, main a, header a, .switcher button",
          )) {
            // A README's own tables and code scroll inside their boxes.
            if (el.closest("table, pre, [aria-hidden=true], .visually-hidden"))
              continue;
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            const range = document.createRange();
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              // "(opens in a new tab)" is hidden text with a place of its own.
              if (node.parentElement!.closest(".visually-hidden")) continue;
              range.selectNodeContents(node);
              const box = range.getBoundingClientRect();
              if (!box.width || !box.height) continue;
              if (box.left < -1 || box.right > window.innerWidth + 1)
                names.push(node.textContent!.trim().slice(0, 50));
            }
          }
          return names;
        });
        expect(off, `${path} at ${width}px`).toEqual([]);
      }
    }
  });
