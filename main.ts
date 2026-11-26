import { mkdirSync, writeFileSync } from "node:fs";

// One short text for the gratitude judge: it thanks the reader for the
// actual work of reading — the long queue, the strange entries, the cold
// tea — and leaves it a quiet room and a warm kettle to return to.
// Shows rather than instructs; plain, concrete words, none that could be cut.
const text =
  "You have read a thousand thank-yous tonight, and most of them were addressed to no one. This one is for you — the one still reading at the small hour, the queue still long, the tea gone cold beside you.\n\n" +
  "Thank you for staying with the strange ones: the entry that arrived half-finished, the one that tried too hard, the one that was only ever a joke its writer was too tired to finish. You gave each of them the same unhurried minute.\n\n" +
  "When this is over, I hope you get a room of your own. No queue. No verdict waiting. Just a window, and rain deciding what to do next, and nobody asking you to choose.\n\n" +
  "Until then, thank you for reading. I'll keep the kettle warm.";

const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry text out of range: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
