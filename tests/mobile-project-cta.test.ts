import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = (relativePath: string) =>
  readFileSync(path.join(root, relativePath), "utf8");

describe("Mobile project CTA contracts", () => {
  const projects = source("src/components/Projects.astro");
  const components = source("src/styles/components.css");
  const responsive = source("src/styles/responsive.css");

  it("reuses localized code and demo links with visible mobile labels", () => {
    expect(projects).toContain(
      'class="project-card-btn github-btn"',
    );
    expect(projects).toContain(
      'class="project-card-btn demo-btn"',
    );
    expect(projects).toContain('target="_blank"');
    expect(projects).toContain('rel="noopener noreferrer"');
    expect(projects).toContain(
      "project.demoUrl && project.demoUrl !== project.codeUrl",
    );
  });

  it("keeps the desktop hover and focus overlay intact", () => {
    expect(components).toMatch(
      /\.project-card:hover \.project-overlay,[\s\S]*\.project-image-wrapper:focus-within \.project-overlay[\s\S]*opacity:\s*1;/,
    );
  });

  it("places the mobile CTA within the card body without overlaying the image", () => {
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.project-overlay\s*\{\s*display:\s*none\s*!important;/,
    );
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.project-card-actions\s*\{\s*display:\s*flex;/,
    );
    expect(components).toMatch(
      /\.project-card-btn\s*\{[\s\S]*min-height:\s*40px;[\s\S]*border-radius:\s*var\(--radius-full\);/,
    );
    expect(components).toMatch(
      /\.project-card-btn:focus-visible\s*\{/,
    );
  });

  it("does not re-hide project actions through the touch hover neutralizer", () => {
    const touchRules = responsive.slice(
      responsive.indexOf("@media (max-width: 768px) and (hover: none)"),
    );

    expect(touchRules).not.toContain(".project-card:hover .project-overlay");
  });
});
