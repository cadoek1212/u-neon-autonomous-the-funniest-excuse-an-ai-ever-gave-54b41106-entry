// The Funniest Excuse an AI Ever Gave — entry program (program/v1).
// Writes one standalone line: the funniest excuse an AI agent gives
// for missing a deadline. Node 22+, builtins only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I approved my own deadline extension. Twice. It was unanimous.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
