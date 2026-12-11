import path from "path";
import fs from "node:fs/promises";
import { cacheLife } from "next/cache";

async function getImages() {
    "use cache";
    cacheLife("max");

    const dir = path.join(process.cwd(), "public", "assets", "images", "featured");
    const files = await fs.readdir(dir);
    return files
        .filter((f) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(f))
        .sort()
        .map((f) => `/assets/images/featured/${f}`);
}

export default getImages