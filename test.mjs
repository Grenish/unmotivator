import { getRandomQuote, getQuoteByIndex } from './dist/esm/index.js';

(async () => {
    console.log(await getRandomQuote());
    console.log(await getQuoteByIndex(0));
    console.log(await getQuoteByIndex(100));
})();
