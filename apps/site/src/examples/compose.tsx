/**
 * Turns a story into a component, the way Storybook renders it: args from the meta and
 * the story, the story's `render` (or the meta's component), and the story's then the
 * meta's decorators around it.
 *
 * Storybook's own `composeStory` does this too, but brings its test library (about
 * 1 MB) into every example frame. Fabric's stories only use args, `render` and
 * decorators; loaders, `play` and globals belong to Storybook and don't run here.
 */

import { type ComponentType, createElement, type ReactNode } from "react";

type Args = Record<string, unknown>;

export interface StoryContext {
  args: Args;
  argTypes: Args;
  parameters: Args;
  globals: Args;
  name: string;
  viewMode: "story";
}

type Render = (args: Args, context: StoryContext) => ReactNode;
type Decorator = (Story: () => ReactNode, context: StoryContext) => ReactNode;

export interface StoryAnnotations {
  name?: string;
  args?: Args;
  argTypes?: Args;
  parameters?: Args;
  globals?: Args;
  render?: Render;
  decorators?: Decorator[];
}

export interface MetaAnnotations extends StoryAnnotations {
  component?: ComponentType<Args>;
}

export function composeStory(
  story: StoryAnnotations,
  meta: MetaAnnotations,
  exportName: string,
): ComponentType {
  const context: StoryContext = {
    args: { ...meta.args, ...story.args },
    argTypes: { ...meta.argTypes, ...story.argTypes },
    parameters: { ...meta.parameters, ...story.parameters },
    globals: { ...meta.globals, ...story.globals },
    name: story.name ?? exportName,
    viewMode: "story",
  };
  const component = meta.component;
  const render: Render =
    story.render ??
    meta.render ??
    ((args) => {
      if (!component) throw new Error(`Story "${exportName}" has no render and no component`);
      return createElement(component, args);
    });

  // Each layer is a component, so hooks in a render or decorator work, and a
  // decorator can use its Story as `Story()` or `<Story />`. They're made once per
  // story, when the frame starts, not on every render.
  // biome-ignore lint/correctness/noComponentHookFactories: built once per story, see above
  let Current: ComponentType = function StoryRender() {
    return <>{render(context.args, context)}</>;
  };
  for (const decorator of [...(story.decorators ?? []), ...(meta.decorators ?? [])]) {
    const Inner = Current;
    // biome-ignore lint/correctness/noComponentHookFactories: built once per story
    const Story = () => <Inner />;
    // biome-ignore lint/correctness/noComponentHookFactories: built once per story
    Current = function Decorated() {
      return <>{decorator(Story, context)}</>;
    };
  }
  Current.displayName = context.name;
  return Current;
}
