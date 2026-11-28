import type { ReactNode } from "react";
import type { Metadata } from "next";
import { PolicySection } from "@/components/policies/PolicySection";
import { Divider } from "@/components/ui/Divider";
import { InternalLink } from "@/components/ui/InternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  COURSE_PROJECT_DUE,
  courseProjectOverview,
  finalProjectParts,
  type FinalProjectPart,
} from "@/lib/data/courseProject";

export const metadata: Metadata = { title: "Course Project" };

const PROJECT_1_LABEL = "Project 1";

/** Wrap every "Project 1" in a link to the existing spec. */
function linkProject1(text: string): ReactNode {
  const index = text.indexOf(PROJECT_1_LABEL);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <InternalLink href="/project-1">{PROJECT_1_LABEL}</InternalLink>
      {linkProject1(text.slice(index + PROJECT_1_LABEL.length))}
    </>
  );
}

/** One submit line stays inline. Several become a nested list. */
function SubmitList({ items }: { items: readonly string[] }) {
  if (items.length === 1) {
    return <> Submit {items[0]}</>;
  }

  return (
    <>
      {" "}
      Submit:
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function FinalProjectPartItem({ part }: { part: FinalProjectPart }) {
  return (
    <li>
      <strong>{part.title}.</strong> {linkProject1(part.body)}
      <SubmitList items={part.submit} />
    </li>
  );
}

/** Final project spec. Requirements live in src/lib/data/courseProject.ts. */
export default function CourseProjectPage() {
  return (
    <div className="max-w-3xl space-y-10">
      <div className="space-y-2">
        <SectionHeading as="h1">Course Project</SectionHeading>
        <p className="text-sm" style={{ color: "var(--cs-muted)" }}>
          Due {COURSE_PROJECT_DUE}
        </p>
      </div>

      <PolicySection id="overview" title="Overview">
        <p>{linkProject1(courseProjectOverview)}</p>
      </PolicySection>

      <Divider />

      <PolicySection id="final-project" title="Final Project">
        <ul className="list-disc space-y-3 pl-5">
          {finalProjectParts.map((part) => (
            <FinalProjectPartItem key={part.title} part={part} />
          ))}
        </ul>
      </PolicySection>
    </div>
  );
}
