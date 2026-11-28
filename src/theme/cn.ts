import { createCn } from "cn/config";

/**
 * Joins class names and drops conflicting Tailwind classes (the last one wins):
 *   cn("px-2", isWide && "px-6") → "px-6"
 *
 * It has to know our custom tokens: unknown `text-*` classes count as colors by
 * default, so `text-label` (a size) would wrongly remove `text-primary-foreground`.
 * When adding a font-size or font-weight token in typography.css, add it here too.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "title", "heading", "subheading", "body", "label", "caption"] },
      ],
      "font-weight": [{ font: ["regular"] }],
    },
  },
});
