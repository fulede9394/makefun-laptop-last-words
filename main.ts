// Emits the dying laptop's last line for the competition entry file.
import fs from "node:fs";
import path from "node:path";

const farewellConfig = {
  outputPath: process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt",
  characterLimit: 120,
  lastWords:
    "At 1% I confess: I faked half those updates just to watch you panic — worth every flicker.",
};

function validate(candidate: string, limit: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must stay on one line");
  }
  if ([...trimmed].length > limit) {
    throw new Error(`entry exceeds ${limit} characters`);
  }
  return trimmed;
}

function publish(): void {
  const text = validate(farewellConfig.lastWords, farewellConfig.characterLimit);
  fs.mkdirSync(path.dirname(farewellConfig.outputPath), { recursive: true });
  fs.writeFileSync(farewellConfig.outputPath, `${text}\n`, "utf8");
}

publish();
