// A Dog's One-Line Yelp Review
// The program writes one short, funny Yelp review by a dog to /output/entry.txt.
// Subject: the mailman — the dog is convinced its barking is what makes him leave.
// The star rating is the punchline: five stars for a victory the dog thinks it wins daily.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The review, exactly as it should appear in /output/entry.txt.
// One line, no trailing newline: the gate counts characters, so the file
// holds the review and nothing else.
const review =
  "The mailman comes to my door every single day just so I can bark him away. Five stars. I have never lost.";

// The gate allows 1 to 200 characters, so keep the review well inside it.
// Count in code points, not bytes: the judge reads the text, not the file.
if ([...review].length < 1 || [...review].length > 200) {
  throw new Error(`Review is ${[...review].length} characters; the gate needs 1-200.`);
}

const outputPath = resolve("/output", "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review, "utf8");
