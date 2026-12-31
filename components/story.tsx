import type { JSONContent } from "@tiptap/core";
import { Fragment, type ReactNode } from "react";
import { safeHref, safeImage } from "@/lib/story";

function render(node: JSONContent): ReactNode {
  const children = node.content?.map((child, i) => (
    <Fragment key={i}>{render(child)}</Fragment>
  ));
  switch (node.type) {
    case "doc":
      return children;
    case "paragraph":
      return <p>{children}</p>;
    case "heading":
      return node.attrs?.level === 3 ? (
        <h3>{children}</h3>
      ) : (
        <h2>{children}</h2>
      );
    case "blockquote":
      return <blockquote>{children}</blockquote>;
    case "bulletList":
      return <ul>{children}</ul>;
    case "orderedList":
      return <ol start={node.attrs?.start}>{children}</ol>;
    case "listItem":
      return <li>{children}</li>;
    case "codeBlock":
      return (
        <pre>
          <code>{children}</code>
        </pre>
      );
    case "horizontalRule":
      return <hr />;
    case "hardBreak":
      return <br />;
    case "image":
      return safeImage(node.attrs?.src) ? (
        <img src={node.attrs.src} alt={node.attrs.alt || ""} />
      ) : null;
    case "text": {
      let result: ReactNode = node.text;
      for (const mark of node.marks ?? []) {
        switch (mark.type) {
          case "bold":
            result = <strong>{result}</strong>;
            break;
          case "italic":
            result = <em>{result}</em>;
            break;
          case "underline":
            result = <u>{result}</u>;
            break;
          case "strike":
            result = <s>{result}</s>;
            break;
          case "code":
            result = <code>{result}</code>;
            break;
          case "link":
            if (safeHref(mark.attrs?.href))
              result = (
                <a
                  href={mark.attrs.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {result}
                </a>
              );
            break;
        }
      }
      return result;
    }
    default:
      return null;
  }
}

export function Story({ doc }: { doc: JSONContent }) {
  return <div className="story">{render(doc)}</div>;
}
