import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { parse } from "smol-toml";

import { Resume } from "@neelshah400/schemas/resume";

const resumePath = resolve(process.cwd(), "../../content/resume/resume.toml");

let resumePromise: Promise<Resume> | undefined;

export function getResume(): Promise<Resume> {
  resumePromise ??= readFile(resumePath, "utf8").then((source) => Resume.parse(parse(source)));

  return resumePromise;
}
