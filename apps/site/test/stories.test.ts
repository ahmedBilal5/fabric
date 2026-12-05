import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { remarkExamples } from "../remark-examples";
import { dedent, jsxElement, parseStories } from "../stories";

const STORIES = `
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { FabricButton } from ".";

const meta = {
  title: "Components/FabricButton",
  component: FabricButton,
  args: { size: "small" },
} satisfies Meta<typeof FabricButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "contained", children: "Save", onClick: fn() },
};

export const WithStartIcon: Story = {
  name: "With startIcon",
  args: { disabled: true, startIcon: <SaveIcon />, title: 'A "b"' },
};

export const AllVariants: Story = {
  render: () => (
    <Stack>
      <FabricButton variant="text">Text</FabricButton>
    </Stack>
  ),
};

export const Counter: Story = {
  render: () => {
    const [count, setCount] = useState(0);
    return <FabricButton onClick={() => setCount(count + 1)}>{count}</FabricButton>;
  },
};

export const Spread: Story = {
  args: { color: "error" },
  render: (args) => <FabricButton {...args}>Delete</FabricButton>,
};

export const Menu: Story = {
  args: { menu: [{ label: "Edit", onClick: fn() }] },
};
`;

describe("parseStories", () => {
  const file = parseStories("Button.stories.tsx", STORIES);
  const byName = Object.fromEntries(file.stories.map((s) => [s.exportName, s]));

  it("reads the title and Storybook's story ids", () => {
    expect(file.title).toBe("Components/FabricButton");
    expect(byName.Default.id).toBe("components-fabricbutton--default");
    expect(byName.WithStartIcon.id).toBe("components-fabricbutton--with-start-icon");
    expect(byName.AllVariants.id).toBe("components-fabricbutton--all-variants");
  });

  it("names stories by their name, or their export name in words", () => {
    expect(byName.WithStartIcon.name).toBe("With startIcon");
    expect(byName.AllVariants.name).toBe("All Variants");
  });

  it("writes args as JSX, merged with the meta's and without fn() handlers", () => {
    expect(byName.Default.source).toBe(
      '<FabricButton size="small" variant="contained">Save</FabricButton>',
    );
    expect(byName.WithStartIcon.source).toBe(
      `<FabricButton\n  size="small"\n  disabled\n  startIcon={<SaveIcon />}\n  title={"A \\"b\\""}\n/>`,
    );
  });

  it("shows a render function's JSX", () => {
    expect(byName.AllVariants.source).toBe(
      '<Stack>\n  <FabricButton variant="text">Text</FabricButton>\n</Stack>',
    );
  });

  it("shows a render with hooks as a component", () => {
    expect(byName.Counter.source).toBe(
      "function Counter() {\n  const [count, setCount] = useState(0);\n  return <FabricButton onClick={() => setCount(count + 1)}>{count}</FabricButton>;\n}",
    );
  });

  it("writes out {...args} in a render", () => {
    expect(byName.Spread.source).toBe(
      '<FabricButton size="small" color="error">Delete</FabricButton>',
    );
  });

  it("turns fn() inside values into a plain handler", () => {
    expect(byName.Menu.source).toContain("onClick: () => {} }]");
  });

  it("fails without a meta title", () => {
    expect(() => parseStories("x.stories.tsx", "export default {};")).toThrow(/title/);
  });
});

describe("jsxElement", () => {
  it("breaks long elements over lines", () => {
    const attrs = ['variant="contained"', 'color="error"', "startIcon={<DeleteIcon />}"];
    expect(jsxElement("FabricButton", attrs, "Delete everything in this workspace")).toBe(
      '<FabricButton\n  variant="contained"\n  color="error"\n  startIcon={<DeleteIcon />}\n>\n  Delete everything in this workspace\n</FabricButton>',
    );
  });
});

describe("dedent", () => {
  it("removes the common indent after the first line", () => {
    expect(dedent("a\n    b\n      c")).toBe("a\nb\n  c");
  });
});

describe("remarkExamples", () => {
  const dir = mkdtempSync(join(tmpdir(), "examples-"));
  writeFileSync(join(dir, "Button.stories.tsx"), STORIES);
  const page = join(dir, "page.mdx");

  const esm = (source: string) => ({
    type: "mdxjsEsm",
    value: `import * as S from "${source}";`,
    data: {
      estree: {
        body: [
          {
            type: "ImportDeclaration",
            source: { value: source },
            specifiers: [{ type: "ImportNamespaceSpecifier", local: { name: "S" } }],
          },
        ],
      },
    },
  });
  const example = (of: string) => ({
    type: "mdxJsxFlowElement",
    name: "Example",
    attributes: [
      { type: "mdxJsxAttribute", name: "of", value: { type: "expression", value: of } },
      { type: "mdxJsxAttribute", name: "height", value: "200" },
    ],
    children: [],
  });
  const run = (children: object[]) => {
    const tree = { type: "root", children };
    remarkExamples({ repoRoot: dir })(tree as never, { path: page });
    return tree as { children: Record<string, unknown>[] };
  };

  it("drops the stories import and fills in the example", () => {
    const tree = run([esm("./Button.stories"), example("S.Default")]);
    expect(tree.children).toHaveLength(1);
    const [node] = tree.children;
    expect(node.attributes).toEqual([
      { type: "mdxJsxAttribute", name: "height", value: "200" },
      { type: "mdxJsxAttribute", name: "id", value: "components-fabricbutton--default" },
      { type: "mdxJsxAttribute", name: "name", value: "Default" },
      { type: "mdxJsxAttribute", name: "file", value: "Button.stories.tsx" },
    ]);
    expect(node.children).toEqual([
      {
        type: "code",
        lang: "tsx",
        value: '<FabricButton size="small" variant="contained">Save</FabricButton>',
      },
    ]);
  });

  it("fails on a story that doesn't exist", () => {
    expect(() => run([esm("./Button.stories"), example("S.Nope")])).toThrow(/no story "Nope"/);
  });

  it("fails on a namespace that isn't imported", () => {
    expect(() => run([example("Other.Default")])).toThrow(/isn't an imported stories file/);
  });

  it("fails on a stories file that doesn't exist", () => {
    expect(() => run([esm("./Missing.stories")])).toThrow(/can't find stories file/);
  });
});
