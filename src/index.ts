import generalQuotes from "./quotes/general";
import { DevQuote as devQuotes } from "./quotes/dev";

/**
 * Get a random general demotivational quote.
 */
function Gen(): string {
  return generalQuotes[Math.floor(Math.random() * generalQuotes.length)]!;
}

/**
 * Get a random dev-focused demotivational quote.
 */
function Dev(): string {
  return devQuotes[Math.floor(Math.random() * devQuotes.length)]!;
}

/**
 * Get a random demotivational quote from all categories.
 */
function unmotivate(): string {
  const all = [...generalQuotes, ...devQuotes];
  return all[Math.floor(Math.random() * all.length)]!;
}

// Attach Dev and Gen to unmotivate for dot notation access
unmotivate.Dev = Dev;
unmotivate.Gen = Gen;

// Named exports
export { Dev, Gen };

// Default export
export default unmotivate;
