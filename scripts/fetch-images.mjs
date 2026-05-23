// scripts/fetch-images.mjs
// Usage: node scripts/fetch-images.mjs "<query>" <count> <orientation> <outDir> [prefix]
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [query = "high fashion model portrait", count = "6", orientation = "portrait", outDir = "public/images/model", prefix = "img-"] = process.argv.slice(2);
const COUNT = Number(count);

function getKey() {
    if (process.env.PEXELS_API_KEY) return process.env.PEXELS_API_KEY.trim();
    try {
        const line = readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith("PEXELS_API_KEY="));
        if (line) return line.slice(15).trim().replace(/^["']|["']$/g, "");
    } catch { }
    return null;
}

const key = getKey();
if (!key || key === "paste_your_real_key_here") { console.error("❌ No real PEXELS_API_KEY found."); process.exit(1); }

const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${COUNT}&orientation=${orientation}`;
const res = await fetch(url, { headers: { Authorization: key } });
if (!res.ok) { console.error(`❌ Pexels ${res.status} ${res.statusText}`); process.exit(1); }

const photos = ((await res.json()).photos || []).slice(0, COUNT);
mkdirSync(outDir, { recursive: true });

let i = 1;
for (const p of photos) {
    const src = p.src.large2x || p.src.large || p.src.original;
    const buf = Buffer.from(await (await fetch(src)).arrayBuffer());
    const name = `${prefix}${String(i).padStart(2, "0")}.jpg`;
    writeFileSync(join(outDir, name), buf);
    console.log(`✅ ${name}  ←  ${p.photographer}`);
    i++;
}
console.log(`\n${photos.length} images → ${outDir}/   |  now run: rm -rf .next && npm run dev`);