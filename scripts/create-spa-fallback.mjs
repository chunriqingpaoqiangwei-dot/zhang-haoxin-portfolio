import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(projectRoot, "dist", "index.html");
const fallbackPath = path.join(projectRoot, "dist", "404.html");

fs.copyFileSync(indexPath, fallbackPath);
