import loadQuotes from "./quote.js";

/**
 * Returns a random quote.
 * @returns {Promise<string>} A random quote.
 */
export async function getRandomQuote(): Promise<string> {
    const quotes = await loadQuotes();
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

/**
 * Returns a quote by its index.
 * @param {number} index The index of the quote to return.
 * @returns {Promise<string | undefined>} The quote at the specified index, or undefined if the index is out of bounds.
 */
export async function getQuoteByIndex(index: number): Promise<string | undefined> {
    const quotes = await loadQuotes();
    return quotes[index];
}