"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Eye,
  Pencil,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  languages,
  languageSettings,
  profile,
  topics,
  type Post,
} from "@/content";
import { excerpt, maxStoryBytes, storyContent } from "@/lib/story";
import { Story } from "@/components/story";
import { extensions } from "./extensions";
import { Formatting } from "./formatting";
import { changeArticle } from "./actions";

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[‘’ʻʼ'\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-|-$/g, "");
}

async function imageData(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw Error();
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    for (const size of [1440, 1080, 800, 600]) {
      const ratio = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      canvas
        .getContext("2d")!
        .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL("image/webp", 0.83);
      if (data.length <= 240000) return data;
    }
    throw Error();
  } finally {
    bitmap.close();
  }
}

export function Editor({ article, local }: { article?: Post; local: boolean }) {
  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug);
  const [summary, setSummary] = useState(
    article?.autoSummary ? "" : (article?.summary ?? ""),
  );
  const [preview, setPreview] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [dirty, setDirty] = useState(false);
  const settings = useRef<HTMLDialogElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const content = useMemo(() => storyContent(article), [article]);

  function changed() {
    setDirty(true);
    setMessage("");
  }

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      ...extensions,
      Placeholder.configure({
        placeholder: "Hikoyangizni yozing…",
        showOnlyWhenEditable: true,
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "story",
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": "Maqola matni",
      },
      handlePaste: (_, event) => {
        const image = event.clipboardData?.files[0];
        if (!image?.type.startsWith("image/")) return false;
        void addImage(image);
        return true;
      },
      handleDrop: (_, event, __, moved) => {
        const image = event.dataTransfer?.files[0];
        if (moved || !image?.type.startsWith("image/")) return false;
        void addImage(image);
        return true;
      },
    },
    onUpdate: changed,
  });

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function addImage(image: File) {
    if (!editor || busy) return;
    setBusy(true);
    try {
      const src = await imageData(image);
      if (
        new Blob([JSON.stringify(editor.getJSON()), src]).size >
        maxStoryBytes - 200
      ) {
        setMessage("Maqola hajmi katta. Avval biror rasmni olib tashlang.");
        return;
      }
      editor
        .chain()
        .focus()
        .setImage({ src, alt: image.name.replace(/\.[^.]+$/, "") })
        .run();
    } catch {
      setMessage("Rasm ochilmadi. JPG, PNG yoki WebP fayl tanlang.");
    } finally {
      setBusy(false);
    }
  }

  async function save(intent: "draft" | "publish" | "delete") {
    if (busy || !editor || !form.current) return;
    settings.current?.close();
    const data = new FormData(form.current);
    data.set("intent", intent);
    data.set("title", title);
    data.set("id", article?.id ?? "");
    data.set("updated", article?.updated ?? "");
    data.set("slug", slug?.trim() || slugify(title));
    if (intent === "delete") {
      if (!confirm) return;
      data.set("confirm", "yes");
    } else {
      if (!title.trim()) {
        setMessage("Sarlavha yozing.");
        return;
      }
      if (!data.get("slug")) {
        setMessage("Sozlamalarda maqola manzilini kiriting.");
        return;
      }
      const body = JSON.stringify(editor.getJSON());
      if (new Blob([body]).size > maxStoryBytes) {
        setMessage("Maqola hajmi katta. Rasmlar sonini kamaytiring.");
        return;
      }
      data.set("body", body);
    }
    setBusy(true);
    setMessage("");
    try {
      const error = await changeArticle(data);
      if (error) setMessage(error);
      else setDirty(false);
    } catch {
      setMessage("Saqlab bo‘lmadi. Matnni nusxalab, qayta urinib ko‘ring.");
    } finally {
      setBusy(false);
    }
  }

  const publish = article?.published ? "Yangilash" : "Chop etish";
  return (
    <form
      ref={form}
      onSubmit={(e) => e.preventDefault()}
      onChange={changed}
      onKeyDown={(e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
          e.preventDefault();
          if (!article?.published) void save("draft");
        }
      }}
    >
      <div className="write-bar">
        <a className="return" aria-label="Maqolalar" href="?">
          <ArrowLeft size={19} />
          <span>Maqolalar</span>
        </a>
        {local && <small className="local-indicator">Lokal</small>}
        <div className="write-tools">
          <button
            type="button"
            className="subtle"
            title="Maqola sozlamalari"
            aria-label="Maqola sozlamalari"
            onClick={() => {
              setConfirm(false);
              settings.current?.showModal();
            }}
          >
            <SlidersHorizontal size={18} />
          </button>
          <button
            type="button"
            className="subtle"
            title={preview ? "Matnga qaytish" : "Oldindan ko‘rish"}
            aria-label={preview ? "Matnga qaytish" : "Oldindan ko‘rish"}
            onClick={() => setPreview(!preview)}
          >
            {preview ? <Pencil size={18} /> : <Eye size={19} />}
            <span>{preview ? "Tahrirlash" : "Oldindan ko‘rish"}</span>
          </button>
          {!article?.published && (
            <button
              type="button"
              className="secondary"
              aria-label="Qoralama saqlash"
              disabled={busy || !editor}
              onClick={() => save("draft")}
            >
              Qoralama
            </button>
          )}
          <button
            type="button"
            className="publish"
            disabled={busy || !editor}
            onClick={() => save("publish")}
          >
            {publish}
          </button>
        </div>
      </div>
      {message && (
        <p role="alert" className="editor-alert">
          {message}
        </p>
      )}
      <section className="paper">
        {preview ? (
          <h1>{title || "Sarlavha"}</h1>
        ) : (
          <textarea
            name="title"
            rows={1}
            className="story-title"
            aria-label="Sarlavha"
            placeholder="Sarlavha"
            maxLength={150}
            value={title}
            autoFocus
            onChange={(e) => setTitle(e.target.value.replace(/[\r\n]+/g, " "))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                editor?.commands.focus("start");
              }
            }}
          />
        )}
        <div className="byline">
          <span>
            {profile.firstName} {profile.lastName}
          </span>
          <label>
            <select
              aria-label="Til"
              name="lang"
              defaultValue={article?.lang ?? "uz"}
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {languageSettings[l].name}
                </option>
              ))}
            </select>
            <ChevronDown size={13} />
          </label>
          <label>
            <select
              aria-label="Mavzu"
              name="topic"
              defaultValue={article?.topic ?? "coding"}
            >
              {Object.entries(topics).map(([key, t]) => (
                <option key={key} value={key}>
                  {t.uz}
                </option>
              ))}
            </select>
            <ChevronDown size={13} />
          </label>
        </div>
        <div className="manuscript" hidden={preview}>
          <input
            ref={file}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) void addImage(selected);
              e.target.value = "";
            }}
          />
          <EditorContent editor={editor} />
          {editor && !preview && (
            <Formatting
              editor={editor}
              pickImage={() => file.current?.click()}
            />
          )}
        </div>
        {preview && editor && (
          <div className="preview">
            <Story doc={editor.getJSON()} />
          </div>
        )}
      </section>
      <dialog ref={settings} className="sheet" aria-label="Maqola sozlamalari">
        <div className="row">
          <h2>Maqola sozlamalari</h2>
          <button
            type="button"
            aria-label="Yopish"
            className="subtle"
            onClick={() => settings.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <label>
          Maqola manzili
          <input
            name="slug"
            maxLength={80}
            value={slug ?? slugify(title)}
            placeholder="maqola-manzili"
            onChange={(e) => setSlug(e.target.value)}
          />
          <small>Tarjimalar uchun bir xil manzil kiriting.</small>
        </label>
        <label>
          Qisqa mazmun
          <textarea
            name="summary"
            rows={4}
            value={summary}
            maxLength={320}
            onChange={(e) => setSummary(e.target.value)}
            placeholder={
              excerpt(editor?.getText() ?? "") ||
              "Matn boshidan avtomatik olinadi."
            }
          />
          <small>Bo‘sh qoldirsangiz, maqola boshidan olinadi.</small>
        </label>
        <div className="row">
          {article?.published && (
            <button
              type="button"
              className="secondary"
              disabled={busy}
              onClick={() => save("draft")}
            >
              Nashrdan olish
            </button>
          )}
          <button
            className="publish"
            type="button"
            onClick={() => settings.current?.close()}
          >
            <Check size={16} />
            Tayyor
          </button>
        </div>
        {article && (
          <div className="row">
            <button
              type="button"
              className="danger"
              onClick={() => setConfirm(!confirm)}
            >
              {confirm ? "Bekor qilish" : "O‘chirish"}
            </button>
            {confirm && (
              <button
                className="danger"
                type="button"
                disabled={busy}
                onClick={() => save("delete")}
              >
                Ha, butunlay o‘chirish
              </button>
            )}
          </div>
        )}
      </dialog>
    </form>
  );
}
