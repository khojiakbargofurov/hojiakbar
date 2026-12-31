"use client";
import { useEffect, useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import { BubbleMenu, type BubbleMenuProps } from "@tiptap/react/menus";
import {
  Bold,
  Italic,
  Link2,
  Unlink,
  Heading2,
  Heading3,
  Quote,
  Code,
  List,
  ListOrdered,
  Plus,
  ImagePlus,
  Minus,
  type LucideIcon,
} from "lucide-react";
import { safeHref } from "@/lib/story";

type Tool = [string, LucideIcon, () => void, boolean?];

function Tools({ items }: { items: Tool[] }) {
  return items.map(([label, Icon, action, pressed]) => (
    <button
      key={label}
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={pressed}
      onMouseDown={(event) => event.preventDefault()}
      onClick={action}
    >
      <Icon size={18} strokeWidth={2.1} />
    </button>
  ));
}

const bubbleOptions: BubbleMenuProps["options"] = {
  placement: "top",
  offset: 10,
  shift: { padding: 6 },
};
const showSelection: BubbleMenuProps["shouldShow"] = ({
  editor,
  view,
  state,
}) =>
  editor.isEditable &&
  view.hasFocus() &&
  !state.selection.empty &&
  !editor.isActive("image");

export function Formatting({
  editor,
  pickImage,
}: {
  editor: Editor;
  pickImage: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [top, setTop] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const place = () => {
      const { $from } = editor.state.selection;
      const block = $from.depth && editor.view.nodeDOM($from.before(1));
      if (block instanceof HTMLElement) setTop(block.offsetTop);
    };
    const move = () => {
      place();
      setExpanded(false);
    };
    const observer = new ResizeObserver(place);
    observer.observe(editor.view.dom);
    editor.on("selectionUpdate", move);
    editor.on("update", move);
    place();
    return () => {
      observer.disconnect();
      editor.off("selectionUpdate", move);
      editor.off("update", move);
    };
  }, [editor]);

  const chain = () => editor.chain().focus();
  const heading: Tool = [
    "Sarlavha",
    Heading2,
    () => chain().toggleHeading({ level: 2 }).run(),
    editor.isActive("heading", { level: 2 }),
  ];
  const quote: Tool = [
    "Iqtibos",
    Quote,
    () => chain().toggleBlockquote().run(),
    editor.isActive("blockquote"),
  ];
  function openLink() {
    const input = link.current!;
    input.value = editor.getAttributes("link").href || "";
    input.setCustomValidity("");
    dialog.current?.showModal();
    input.select();
  }
  function applyLink(remove = false) {
    const input = link.current!;
    let href = input.value.trim();
    if (href && !/^[a-z][a-z\d+.\-]*:/i.test(href)) href = "https://" + href;
    if (!remove && !safeHref(href)) {
      input.setCustomValidity(
        "To‘g‘ri havola kiriting. Masalan, https://example.com",
      );
      input.reportValidity();
      return;
    }
    dialog.current?.close();
    const command = chain().extendMarkRange("link");
    if (remove) command.unsetLink().run();
    else command.setLink({ href }).run();
  }

  return (
    <>
      <div
        className="insert-menu"
        style={{ top }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setExpanded(false);
        }}
      >
        <button
          className="insert-toggle"
          type="button"
          aria-label="Qo‘shish"
          aria-expanded={expanded}
          title="Rasm, ro‘yxat yoki iqtibos qo‘shish"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => setExpanded(!expanded)}
        >
          <Plus size={20} />
        </button>
        {expanded && (
          <div
            className="tool-strip"
            role="group"
            aria-label="Maqolaga qo‘shish"
            onClick={() => setExpanded(false)}
          >
            <Tools
              items={[
                ["Rasm yuklash", ImagePlus, pickImage],
                heading,
                [
                  "Nuqtali ro‘yxat",
                  List,
                  () => chain().toggleBulletList().run(),
                  editor.isActive("bulletList"),
                ],
                [
                  "Raqamli ro‘yxat",
                  ListOrdered,
                  () => chain().toggleOrderedList().run(),
                  editor.isActive("orderedList"),
                ],
                quote,
                [
                  "Ajratuvchi chiziq",
                  Minus,
                  () => chain().setHorizontalRule().run(),
                ],
              ]}
            />
          </div>
        )}
      </div>
      <BubbleMenu
        editor={editor}
        updateDelay={50}
        options={bubbleOptions}
        shouldShow={showSelection}
      >
        <div role="group" className="tool-strip" aria-label="Matnni formatlash">
          <Tools
            items={[
              [
                "Qalin",
                Bold,
                () => chain().toggleBold().run(),
                editor.isActive("bold"),
              ],
              [
                "Kursiv",
                Italic,
                () => chain().toggleItalic().run(),
                editor.isActive("italic"),
              ],
              ["Havola", Link2, openLink, editor.isActive("link")],
              heading,
              [
                "Kichik sarlavha",
                Heading3,
                () => chain().toggleHeading({ level: 3 }).run(),
                editor.isActive("heading", { level: 3 }),
              ],
              quote,
              [
                "Kod",
                Code,
                () => chain().toggleCode().run(),
                editor.isActive("code"),
              ],
            ]}
          />
        </div>
      </BubbleMenu>
      <dialog className="sheet" ref={dialog} aria-label="Havola">
        <label>
          Havola
          <input
            ref={link}
            placeholder="https://"
            type="text"
            inputMode="url"
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyLink();
              }
            }}
          />
        </label>
        <div className="row">
          <button
            type="button"
            className="subtle"
            onClick={() => dialog.current?.close()}
          >
            Bekor qilish
          </button>
          {editor.isActive("link") && (
            <button
              type="button"
              className="subtle"
              aria-label="Havolani olib tashlash"
              onClick={() => applyLink(true)}
            >
              <Unlink size={17} />
            </button>
          )}
          <button type="button" onClick={() => applyLink()}>
            Qo‘llash
          </button>
        </div>
      </dialog>
    </>
  );
}
