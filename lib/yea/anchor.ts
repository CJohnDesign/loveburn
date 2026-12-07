/** The chat's contract with the page (yea/shared/chat.md section 1). Spread onto any row, card or field. */
export function anchor(kind: string, id: string | number, label: string, ctx?: string) {
  return { "data-anchor": `${kind}:${id}`, "data-anchor-label": label.slice(0, 80), ...(ctx ? { "data-anchor-ctx": ctx.slice(0, 300) } : {}) };
}
