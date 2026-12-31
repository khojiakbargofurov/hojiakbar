import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { safeHref, safeImage } from "@/lib/story";

const LocalImage = Image.extend({
  parseHTML() {
    return [
      {
        tag: "img[src]",
        getAttrs: (element) =>
          safeImage(element.getAttribute("src")) ? {} : false,
      },
    ];
  },
  addInputRules() {
    return [];
  },
});

export const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: {
      openOnClick: false,
      defaultProtocol: "https",
      isAllowedUri: safeHref,
    },
  }),
  LocalImage.configure({ allowBase64: true }),
];
