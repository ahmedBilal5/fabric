import { describe, expect, it } from "vitest";
import {
  type DocgenComponent,
  type DocgenProp,
  defaultText,
  propOrigin,
  splitComponentName,
  toComponentDoc,
  typeText,
} from "../props";
import { remarkPropsTables } from "../remark-props";
import { inlineMarkdown, paragraphs } from "../src/docs/inline-markdown";

const OWN = "/repo/packages/components/src/FabricButton/FabricButton.tsx";
const MUI_BUTTON = "/repo/node_modules/.pnpm/x/node_modules/@mui/material/Button/Button.d.ts";
const MUI_BASE = "/repo/node_modules/@mui/material/ButtonBase/ButtonBase.d.ts";
const REACT = "/repo/node_modules/@types/react/index.d.ts";

const prop = (name: string, fileName: string, extra: Partial<DocgenProp> = {}): DocgenProp => ({
  name,
  required: false,
  description: "",
  type: { name: "string" },
  parent: { fileName, name: "Props" },
  ...extra,
});

describe("propOrigin", () => {
  it("tells Fabric's own props from MUI's and the rest", () => {
    expect(propOrigin(prop("shape", OWN))).toEqual({ kind: "own" });
    expect(propOrigin(prop("variant", MUI_BUTTON))).toEqual({
      kind: "mui",
      from: "Button",
      href: "https://mui.com/material-ui/api/button/",
    });
    expect(propOrigin(prop("disableRipple", MUI_BASE))).toMatchObject({
      from: "ButtonBase",
      href: "https://mui.com/material-ui/api/button-base/",
    });
    expect(propOrigin(prop("onClick", REACT))).toEqual({ kind: "other" });
    const helper = "/repo/node_modules/@mui/material/OverridableComponent/index.d.ts";
    expect(propOrigin(prop("className", helper))).toEqual({ kind: "other" });
  });

  it("links MUI X components to MUI X's docs", () => {
    const file = "/repo/node_modules/@mui/x-date-pickers/DatePicker/DatePicker.types.d.ts";
    expect(propOrigin(prop("value", file))).toMatchObject({
      href: "https://mui.com/x/api/date-pickers/date-picker/",
    });
  });
});

describe("splitComponentName", () => {
  it("reads a plain component name", () => {
    expect(splitComponentName("FabricButton")).toEqual({ name: "FabricButton" });
  });
  it("reads a package-qualified name, so same-named components can be told apart", () => {
    expect(splitComponentName("primitives/FabricGrid")).toEqual({
      pkg: "primitives",
      name: "FabricGrid",
    });
    expect(splitComponentName("advanced-components/tree-view/FabricTreeView")).toEqual({
      pkg: "advanced-components/tree-view",
      name: "FabricTreeView",
    });
  });
});

describe("typeText", () => {
  it("spells out a short union and keeps other types", () => {
    const shape = {
      name: "enum",
      raw: "FabricButtonShape",
      value: [{ value: '"standard"' }, { value: '"round"' }],
    };
    expect(typeText(shape)).toBe('"standard" | "round"');
    expect(typeText({ name: "boolean | null" })).toBe("boolean | null");
  });

  it("keeps the alias for a long union", () => {
    const value = Array.from({ length: 12 }, (_, i) => ({ value: `"${i}"` }));
    expect(typeText({ name: "enum", raw: "Icon", value })).toBe("Icon");
  });
});

describe("defaultText", () => {
  it("quotes string defaults and leaves other values", () => {
    expect(defaultText("standard", '"standard" | "round"')).toBe('"standard"');
    expect(defaultText("'text'", "string")).toBe('"text"');
    expect(defaultText("false", "boolean")).toBe("false");
    expect(defaultText("", "string")).toBeUndefined();
  });
});

describe("toComponentDoc", () => {
  const docgen: DocgenComponent = {
    displayName: "FabricButton",
    props: {
      shape: prop("shape", OWN, {
        description: "Corner style.",
        defaultValue: { value: "standard" },
        type: { name: "enum", value: [{ value: '"standard"' }, { value: '"round"' }] },
      }),
      label: prop("label", OWN, { required: true }),
      variant: prop("variant", MUI_BUTTON, { defaultValue: { value: "'text'" } }),
      color: prop("color", MUI_BUTTON),
      disableRipple: prop("disableRipple", MUI_BASE),
      onClick: prop("onClick", REACT),
    },
  };
  const doc = toComponentDoc(docgen, "packages/components/src/FabricButton/FabricButton.tsx");

  it("lists the component's own props, required first", () => {
    expect(doc.props).toEqual([
      { name: "label", type: "string", default: undefined, required: true, description: "" },
      {
        name: "shape",
        type: '"standard" | "round"',
        default: '"standard"',
        required: false,
        description: "Corner style.",
      },
    ]);
  });

  it("groups MUI props by component, largest group first, and drops HTML attributes", () => {
    expect(doc.inherited).toEqual([
      {
        from: "Button",
        href: "https://mui.com/material-ui/api/button/",
        names: ["color", "variant"],
      },
      {
        from: "ButtonBase",
        href: "https://mui.com/material-ui/api/button-base/",
        names: ["disableRipple"],
      },
    ]);
  });
});

describe("inlineMarkdown", () => {
  it("splits code, bold and links out of text", () => {
    expect(
      inlineMarkdown("Use `round` for **calls to action**, see [MUI](https://mui.com)."),
    ).toEqual([
      { kind: "text", text: "Use " },
      { kind: "code", text: "round" },
      { kind: "text", text: " for " },
      { kind: "strong", text: "calls to action" },
      { kind: "text", text: ", see " },
      { kind: "link", text: "MUI", href: "https://mui.com" },
      { kind: "text", text: "." },
    ]);
  });

  it("joins wrapped lines and splits paragraphs", () => {
    expect(paragraphs("One\nline.\n\nTwo.")).toEqual(["One line.", "Two."]);
  });
});

describe("remarkPropsTables", () => {
  const doc = { name: "FabricButton", file: "x.tsx", props: [], inherited: [] };
  const table = (of: unknown) => ({
    type: "mdxJsxFlowElement",
    name: "PropsTable",
    attributes: [{ type: "mdxJsxAttribute", name: "of", value: of }],
  });
  const run = (node: object) => {
    const tree = { type: "root", children: [node] };
    remarkPropsTables({
      repoRoot: "/repo",
      read: (names) => new Map(names.filter((n) => n === "FabricButton").map((n) => [n, doc])),
    })(tree as never, { path: "page.mdx" });
    return tree.children[0] as { attributes: { name: string; value: { value: string } }[] };
  };

  it("replaces of with the component's props", () => {
    const node = run(table("FabricButton"));
    expect(node.attributes.map((a) => a.name)).toEqual(["doc"]);
    expect(JSON.parse(node.attributes[0].value.value)).toEqual(doc);
  });

  it("fails on a component it can't read", () => {
    expect(() => run(table("Nope"))).toThrow(/no props found for Nope/);
  });

  it("needs of as a string", () => {
    expect(() => run(table({ type: "expression", value: "X" }))).toThrow(/as a string/);
  });
});
