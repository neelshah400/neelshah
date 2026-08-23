import { readFile } from "node:fs/promises";

import { parse } from "smol-toml";

import { Resume } from "@neelshah400/schemas/resume";

const resumeUrl = new URL("../../../../content/resume/resume.toml", import.meta.url);

let resumePromise: Promise<Resume> | undefined;

export function getResume(): Promise<Resume> {
  resumePromise ??= readFile(resumeUrl, "utf8").then((source) =>
    Resume.parse(parse(source)),
  );

  return resumePromise;
}
