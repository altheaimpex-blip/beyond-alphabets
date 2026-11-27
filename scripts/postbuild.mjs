import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("__next.")) {
        const pageTxt = path.join(full, "__PAGE__.txt");
        if (fs.existsSync(pageTxt)) {
          const flatFile = path.join(dir, `${entry.name}.__PAGE__.txt`);
          fs.copyFileSync(pageTxt, flatFile);
          console.log(`Aliased RSC payload: ${path.relative(outDir, flatFile)}`);
        }
      }
      walk(full);
    }
  }
}

if (fs.existsSync(outDir)) {
  walk(outDir);
  console.log("Static RSC payload aliasing complete.");
}
