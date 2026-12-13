# Writing Fabric's docs

These rules cover the docs site (`apps/site/content/docs/`), package READMEs, JSDoc and changesets. How pages are built (frontmatter, `<Example>`, `<PropsTable>`, links between pages, checked code samples) is in the "Docs and stories" section of `CLAUDE.md`.

## Voice

- Say what the code does. A reader should be able to check every sentence against the source.
- No marketing language: no "powerful", "seamless", "beautiful", "effortless", "out of the box", "best-in-class". No "simply", "just" or "easily" in instructions: if it's easy, the reader will see that.
- No filler: no sentence that only introduces the next one ("In this section we'll look at…"), no summary of what the page just said, no section that exists only because other pages have one.
- No promises about future work ("coming soon", "we plan to"). Say what doesn't work today and link its issue (see [Limitations](#limitations)).
- Write to the reader as "you". Use the present tense. Don't use "we".
- Prefer short sentences and common words. Use a list when there are three or more parallel items; otherwise write a sentence.

## Accuracy

- Every statement about behavior matches the code, or it comes out. When you edit a page, check each claim against the source; delete what you can't confirm.
- Code samples compile: `pnpm check:samples` builds every `ts` and `tsx` block against the packages (see "Code samples" in `CLAUDE.md`).
- Don't quote exact sizes, colors or timings ("26px tall", "#C2410C") unless the reader needs the number to make a decision. They change with the theme and go stale. Where a number is needed, take it from the tokens or the theme.
- Describe what Fabric adds or changes. Don't re-document MUI: link MUI's page instead.

## Words and format

- **Spelling:** US English (color, behavior, center, license, canceled, gray). Prop and token names are spelled as in the code, including MUI's `grey` palette.
- **Headings:** sentence case ("Loading state", not "Loading State"). Name the task or the feature, not a category ("Show a spinner while saving", or "Loading"; not "Advanced usage").
- **Names:** components, props and values in code format: `FabricButton`, `loading`, `"outlined"`. Name the component the reader imports (`FabricButton`), not a generic word ("the button component").
- **Punctuation:** use commas, colons, parentheses or a new sentence instead of em dashes. No exclamation marks.
- **Links:** link a page the first time it helps the reader, with the page's name as the text. Write internal links as `?path=/docs/<id>`. Link MUI's API page for the MUI component a Fabric component builds on.
- **Sample data:** neutral names and domains: Acme, Northwind, Contoso, example.com, and people such as Jane Doe. No real products, customers or secrets; use `example-key-…` for keys.
- **Labels in examples:** write button and menu labels in sentence case ("Invite member"). Fabric shows labels as written.

## Examples

- An example shows one thing. Name its story after that thing (`Loading`, `WithStartIcon`), not `KitchenSink` or `AllTheThings`.
- Write stories the way an app would use the component: the code panel shows the story's `render` or `args`.
- Show the states a reader has to handle: disabled, loading, error, empty and long content, where the component has them.
- Interactive examples (dialogs, menus, forms) open, change and close as they would in an app.

## Page templates

Each docs page has frontmatter with `title` (the plain name: "Button", not "FabricButton"), `description` (one sentence saying what it is) and `nav`. The page starts with prose, not a heading.

### Component page

For components, primitives, advanced components, charts, form bindings and kit parts.

```mdx
---
title: Button
description: A button for actions such as Save, Delete and Export.
nav: Components/FabricButton
---

import * as Stories from "…/FabricButton.stories";

One or two sentences: what it is, and what Fabric adds to the MUI component.
When to use something else instead, with a link.

<Example of={Stories.Default} />

## <Feature>

One section per feature or prop group the reader needs (variants, sizes,
states, controlled use, a feature Fabric adds). Each: a short paragraph,
then an example or a code sample.

## Accessibility

Only what is specific to this component and true in the code: keyboard keys,
roles and ARIA attributes it sets, and labels the app must provide. Leave the
section out when there is nothing specific to say.

## Limitations

Only when there are some. See "Limitations" below.

## API

Built on MUI [`Button`](https://mui.com/material-ui/api/button/); every MUI
prop works.

<PropsTable of="FabricButton" />
```

Leave out:

- "Kitchen sink" examples and quick-link rows (source, design guidelines).
- A "See also" list. Link related components where the reader needs them, usually in the opening paragraph.
- A "Relation to MUI" section. It is the one line at the top of "API". When a component is not built on one MUI component, say what it is built from.

### Pattern page

For whole pages in `@fabric-kit/patterns` and the example apps.

1. **Opening:** what the page is for, and the parts it is made of (with links).
2. **Example:** the full page, then the smallest code that renders it. Patterns take rows, values and callbacks and never fetch, so the sample shows where the app's data goes.
3. **Feature sections:** the props an app sets most (one section each).
4. **States:** loading, empty and error.
5. **Building your own:** how to make the same page from its parts when the pattern doesn't fit.
6. **Accessibility** and **Limitations**, as for components.
7. **API:** `<PropsTable />`.

### Guide page

For foundations and how-to pages (installation, theming, bundle size).

- Open with what the reader will be able to do after the page.
- Headings are tasks: "Make it your brand", "Override one component everywhere".
- Each task: the steps, a code sample that compiles, and the result.
- No "Accessibility" or "API" sections. Link the component pages instead.

### Package README

The README is the package's page on npm.

1. The package name and one sentence saying what it is.
2. Install command, including peer dependencies the app must add.
3. The smallest working sample.
4. A link to the docs page, and the license.

## Limitations

- Say what doesn't work or works only in part, plainly: "Renaming a node has no keyboard shortcut."
- Link the issue that tracks it. No apology and no promised date.
- If there is a workaround, give it.
- If it's a gap Fabric means to close, it has an issue: add it to the [Known limitations](../apps/site/content/docs/foundations/known-limitations.mdx) page too, so every gap is listed in one place. What a component leaves out on purpose (one value, one line) stays on its own page.

## Changesets and JSDoc

- A changeset says what changed for someone using the package, in one or two sentences. Start breaking changes with **Breaking:** and say what to do instead.
- JSDoc on a prop is a sentence that says what the prop does. Add `@default` when the default isn't visible in the code. The props tables are generated from it.
