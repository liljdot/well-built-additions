import path from "path";
import fs from "node:fs/promises";
import { cacheLife } from "next/cache";

async function getImages(location: string) {
    "use cache";
    cacheLife("max");

    const dir = path.join(process.cwd(),"public", location);
    const files = await fs.readdir(dir);
    return files
        .filter((f) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(f))
        .sort()
        .map((f) => `${location}/${f}`);
}

export default getImages