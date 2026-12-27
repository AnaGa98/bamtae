import { Fragment } from "react"

/** Renders copy where *word* becomes <em>word</em> (italic display cut). */
export function Emph({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={index}>{part.slice(1, -1)}</em>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  )
}

/** Strips *markers* for places that need plain text (alt, aria-label). */
export function plain(text: string): string {
  return text.replace(/\*/g, "")
}
