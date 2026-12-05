import { describe, expect, it } from "vitest";
import {
  groupResults,
  headingTitle,
  type PageHit,
  type TitleEntry,
  titleEntries,
  titleMatches,
} from "../src/search/results";

const entry = (label: string, section: string, local = true): TitleEntry => ({
  label,
  title: `${section}/${label}`,
  href: `/docs/${label.toLowerCase()}/`,
  local,
  section,
});

const TITLES = [
  entry("Button", "Components"),
  entry("ButtonGroup", "Components", false),
  entry("Installation", "Foundations"),
  entry("Menu", "Components", false),
];

describe("headingTitle", () => {
  it("drops the heading's section link", () => {
    expect(headingTitle("Requirements#Link to this section")).toBe("Requirements");
    expect(headingTitle("2. Split by page#")).toBe("2. Split by page");
    expect(headingTitle("C# interop")).toBe("C# interop");
  });
});

describe("titleEntries", () => {
  it("flattens the nav into entries with their section", () => {
    const sections = [
      {
        title: "Foundations",
        items: [
          { label: "Installation", title: "Foundations/Installation", href: "/i/", local: true },
        ],
      },
    ];
    expect(titleEntries(sections)).toEqual([
      {
        label: "Installation",
        title: "Foundations/Installation",
        href: "/i/",
        local: true,
        section: "Foundations",
      },
    ]);
  });
});

describe("titleMatches", () => {
  it("ranks names that start with the query first", () => {
    expect(titleMatches("butt", TITLES).map((e) => e.label)).toEqual(["Button", "ButtonGroup"]);
    expect(titleMatches("fabricmenu", TITLES).map((e) => e.label)).toEqual(["Menu"]);
  });

  it("finds nothing for an empty query", () => {
    expect(titleMatches("  ", TITLES)).toEqual([]);
  });
});

describe("groupResults", () => {
  const page = (label: string, section: string, headings: string[] = []): PageHit => ({
    href: `/docs/${label.toLowerCase()}/`,
    title: label,
    section,
    excerpt: `… <mark>${label}</mark> …`,
    headings: headings.map((h) => ({
      href: `/docs/${label.toLowerCase()}/#${h}`,
      title: h,
      excerpt: h,
    })),
  });

  it("lists title matches first, then full-text pages, grouped by section", () => {
    const groups = groupResults(
      [page("Installation", "Foundations", ["peer-dependencies"]), page("Button", "Components")],
      [TITLES[1]],
    );
    expect(groups.map((g) => g.section)).toEqual(["Components", "Foundations"]);
    expect(groups[0].items.map((i) => [i.title, i.kind])).toEqual([
      ["ButtonGroup", "storybook"],
      ["Button", "page"],
    ]);
    expect(groups[1].items.map((i) => [i.title, i.kind])).toEqual([
      ["Installation", "page"],
      ["peer-dependencies", "heading"],
    ]);
  });

  it("shows a page found both ways once, with its headings and excerpt", () => {
    const groups = groupResults([page("Button", "Components", ["loading", "shape"])], [TITLES[0]]);
    expect(groups).toHaveLength(1);
    expect(groups[0].items.map((i) => i.kind)).toEqual(["page", "heading", "heading"]);
    expect(groups[0].items[0].excerpt).toContain("<mark>");
  });

  it("caps the headings per page", () => {
    const groups = groupResults([page("Button", "Components", ["a", "b", "c", "d"])], [], 2);
    expect(groups[0].items).toHaveLength(3);
  });
});
