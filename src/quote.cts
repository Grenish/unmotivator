import fs from "fs/promises";
import path from "path";

let quotes: string[];

async function loadQuotes() {
    if (quotes) {
        return quotes;
    }

    const jsonPath = path.join(__dirname, "..", "quotes.json");

    const data = await fs.readFile(jsonPath, "utf-8");
    quotes = JSON.parse(data);
    return quotes;
}

export default loadQuotes;
