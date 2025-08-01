import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

let quotes: string[];

async function loadQuotes() {
    if (quotes) {
        return quotes;
    }

    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const jsonPath = path.join(__dirname, "..", "quotes.json");

    const data = await fs.readFile(jsonPath, "utf-8");
    quotes = JSON.parse(data);
    return quotes;
}

export default loadQuotes;
