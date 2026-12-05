import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { composeStory } from "../src/examples/compose";

function Button({ label, size }: { label?: string; size?: string }) {
  return (
    <button type="button" data-size={size}>
      {label}
    </button>
  );
}

const meta = {
  component: Button as never,
  args: { size: "small", label: "Meta" },
  decorators: [(Story: () => React.ReactNode) => <main>{Story()}</main>],
};

function html(story: object, name = "Story") {
  const Story = composeStory(story, meta, name);
  return renderToStaticMarkup(<Story />);
}

describe("composeStory", () => {
  it("renders the meta's component with the meta's and the story's args", () => {
    expect(html({ args: { label: "Save" } })).toBe(
      '<main><button type="button" data-size="small">Save</button></main>',
    );
  });

  it("uses the story's render, with hooks", () => {
    const story = {
      render: (args: { label?: unknown }) => {
        const [n] = useState(2);
        return <b>{`${args.label} ${n}`}</b>;
      },
    };
    expect(html(story)).toBe("<main><b>Meta 2</b></main>");
  });

  it("puts the story's decorators inside the meta's, as Storybook does", () => {
    const story = {
      decorators: [
        (Story: () => React.ReactNode) => <section>{Story()}</section>,
        (Story: () => React.ReactNode) => <article>{Story()}</article>,
      ],
    };
    expect(html(story)).toBe(
      '<main><article><section><button type="button" data-size="small">Meta</button></section></article></main>',
    );
  });

  it("is named by the story's name or its export", () => {
    expect(composeStory({ name: "With icon" }, meta, "WithIcon").displayName).toBe("With icon");
    expect(composeStory({}, meta, "WithIcon").displayName).toBe("WithIcon");
  });
});
