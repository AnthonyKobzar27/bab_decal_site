// Final course project spec for /course-project.
// Project 1 is already submitted. This file describes only the new work:
// one Rust integration on that deployed Solidity project.
// Due labels are display strings. Never parse them as Dates.

/** One deadline for the whole Rust integration. */
export const COURSE_PROJECT_DUE = "Friday, December 4, 2026, 11:59 PM PT";

/**
 * Opening frame. The page links each "Project 1" to /project-1.
 * Do not restate the Project 1 spec here.
 */
export const courseProjectOverview =
  "Build on top of Project 1. Add a Rust integration to the Solidity project your team already built and deployed.";

export type FinalProjectPart = {
  /** Bold label for this part of the single final project. */
  title: string;
  /** What to build. */
  body: string;
  /**
   * What to turn in.
   * One entry is a fragment rendered after the word "Submit".
   * Several entries render as a nested list under "Submit:".
   */
  submit: readonly string[];
};

/**
 * The Rust work, as one project with two parts.
 * Keep requirements in the part they belong to so the CLI and the
 * improvement do not repeat each other.
 */
export const finalProjectParts: readonly FinalProjectPart[] = [
  {
    title: "Rust companion CLI",
    body: "Build a small Rust companion CLI that grows on the Solidity project your team already deployed. You should be able to call that contract from the terminal on testnet.",
    submit: ["your repository."],
  },
  {
    title: "Improvement on Project 1",
    body: "Build a real improvement on Project 1 that incorporates Rust.",
    submit: [
      "A short write-up of why you built it and what value it provides.",
      "A live demo connecting a wallet and making a real testnet transaction.",
      "A live deployed site connected to your verified testnet contract, including the contract address, an explorer link, and a README on deploying from scratch.",
    ],
  },
];
