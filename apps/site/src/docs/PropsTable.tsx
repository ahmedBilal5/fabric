import type { ReactNode } from "react";
import type { ComponentDoc } from "../../props";
import { GITHUB_URL } from "../links";
import { inlineMarkdown, paragraphs } from "./inline-markdown";

function Markdown({ text }: { text: string }): ReactNode {
  return paragraphs(text).map((p, i) => (
    <p key={i}>
      {inlineMarkdown(p).map((part, j) => {
        const key = `${j}`;
        if (part.kind === "code") return <code key={key}>{part.text}</code>;
        if (part.kind === "strong") return <strong key={key}>{part.text}</strong>;
        if (part.kind === "link")
          return (
            <a key={key} href={part.href}>
              {part.text}
            </a>
          );
        return part.text;
      })}
    </p>
  ));
}

export interface PropsTableProps {
  /** Filled in from `of="FabricButton"` by `remark-props.ts`. */
  doc: ComponentDoc;
}

/**
 * A component's props, generated from its TypeScript types and JSDoc: its own props in
 * full, and the ones it inherits from MUI by name, with a link to MUI's docs.
 */
export function PropsTable({ doc }: PropsTableProps) {
  return (
    <div className="props">
      {doc.props.length > 0 && (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: lets keyboard users scroll a wide table
        <section className="prose__table" tabIndex={0} aria-label={`${doc.name} props`}>
          <table className="props__table">
            <caption className="visually-hidden">{doc.name} props</caption>
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Default</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((prop) => (
                <tr key={prop.name}>
                  <th scope="row" className="props__name">
                    <code>{prop.name}</code>
                    {prop.required && <span className="props__required">Required</span>}
                  </th>
                  <td data-label="Type" className="props__type">
                    <code>{prop.type}</code>
                  </td>
                  <td data-label="Default">
                    {prop.default ? (
                      <code>{prop.default}</code>
                    ) : (
                      <span className="props__none">
                        <span aria-hidden="true">–</span>
                        <span className="visually-hidden">None</span>
                      </span>
                    )}
                  </td>
                  <td data-label="Description" className="props__desc">
                    <Markdown text={prop.description} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      {doc.inherited.map((group) => (
        <details key={group.from} className="props__inherited">
          <summary>
            {group.names.length} props from MUI <code>{group.from}</code>
          </summary>
          <p>
            {group.names.map((name, i) => (
              <span key={name}>
                {i > 0 && ", "}
                <code>{name}</code>
              </span>
            ))}
          </p>
          <p>
            <a href={group.href}>
              MUI <code>{group.from}</code> API
            </a>{" "}
            describes each of them.
          </p>
        </details>
      ))}
      <p className="props__source">
        Generated from{" "}
        <a href={`${GITHUB_URL}/blob/main/${doc.file}`}>
          <code>{doc.file.split("/").pop()}</code>
        </a>
        .
      </p>
    </div>
  );
}
