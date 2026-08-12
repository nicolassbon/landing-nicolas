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
      'class="overlay-action-label" data-i18n={`projects.items.${idx}.codeLabel`}',
    );
    expect(projects).toContain(
      'class="overlay-action-label" data-i18n={`projects.items.${idx}.demoLabel`}',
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

  it("makes the mobile CTA persistently actionable without a full-image overlay", () => {
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.project-overlay\s*\{[\s\S]*inset:\s*auto 0\.5rem 0\.5rem auto;[\s\S]*background:\s*transparent;[\s\S]*backdrop-filter:\s*none;[\s\S]*opacity:\s*1;[\s\S]*pointer-events:\s*auto;/,
    );
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.overlay-icon-btn\s*\{[\s\S]*min-width:\s*44px;[\s\S]*height:\s*44px;[\s\S]*min-height:\s*44px;/,
    );
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.overlay-action-label\s*\{\s*display:\s*inline;/,
    );
    expect(responsive).toMatch(
      /@media \(max-width: 900px\)[\s\S]*\.overlay-icon-btn:focus-visible\s*\{/,
    );
  });

  it("does not re-hide project actions through the touch hover neutralizer", () => {
    const touchRules = responsive.slice(
      responsive.indexOf("@media (max-width: 768px) and (hover: none)"),
    );

    expect(touchRules).not.toContain(".project-card:hover .project-overlay");
  });
});
