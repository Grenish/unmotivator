# 😈 unmotivator

> A library that gives you random demotivational quotes. Because sometimes you need brutal honesty.

## Installation

```bash
# npm
npm install unmotivator

# bun
bun add unmotivator

# pnpm
pnpm add unmotivator
```

## Usage

```typescript
import unmotivate, {
  unmotivateMany,
  getAllQuotes,
  getQuoteCount,
} from "unmotivator";

// Get a single random demotivational quote
const quote = unmotivate();
console.log(quote);
// Output: "Your bugs have bugs. And those bugs are judging you."

// Get multiple random quotes
const quotes = unmotivateMany(3);
console.log(quotes);
// Output: ["quote1...", "quote2...", "quote3..."]

// Get all quotes (for the full existential crisis experience)
const allQuotes = getAllQuotes();

// Get total quote count
const count = getQuoteCount();
console.log(`${count} ways to feel bad about yourself!`);
```

## API

### `unmotivate(): string`

Returns a random demotivational quote. Perfect for when you're feeling too good about yourself.

### `unmotivateMany(count: number): string[]`

Returns multiple random demotivational quotes. For when one just isn't enough to ruin your day.

### `getAllQuotes(): string[]`

Returns all demotivational quotes at once. Warning: May cause existential crisis.

### `getQuoteCount(): number`

Returns the total number of demotivational quotes available.

## Example Use Cases

- **CI/CD Pipelines**: Display a demotivational quote on every failed build
- **Terminal Startup**: Greet yourself with harsh reality every morning
- **Slack Bots**: Spread the misery to your entire team
- **Error Pages**: Make your users feel _truly_ welcome

## Contributing

Got a soul-crushing quote to add? PRs are welcome! Just make sure it's _appropriately_ demotivating.

## License

MIT © [Grenish Rai](https://github.com/grenish)

---

_"You're not failing, you're just succeeding at being mediocre."_ - unmotivator
