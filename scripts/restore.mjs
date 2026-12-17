// Zaxirani bazaga qaytarish:
//   DATABASE_URL="..." SETUP_KEY="zaxira olingan paytdagi kalit" node scripts/restore.mjs bakdosh-zaxira.bak
import fs from "node:fs";
import { restore } from "../lib/backup.js";
const [, , path] = process.argv;
if (!path || !process.env.SETUP_KEY || !process.env.DATABASE_URL) { console.error("Kerak: DATABASE_URL, SETUP_KEY va fayl nomi"); process.exit(1); }
const r = await restore(fs.readFileSync(path), process.env.SETUP_KEY);
console.log("Zaxira sanasi:", new Date(r.at).toLocaleString()); console.table(r.out); process.exit(0);
