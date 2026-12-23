import Link from "next/link";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Plain text in which [label](/path) becomes a link to one of our pages. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(LINK);
  // split() with two capture groups yields: text, label, path, text, label, …
  return parts.map((part, index) =>
    index % 3 === 0 ? (
      part
    ) : index % 3 === 1 ? (
      <Link key={index} href={parts[index + 1]}>
        {part}
      </Link>
    ) : null,
  );
}

/** The same text without link syntax, for structured data. */
export function plainText(text: string) {
  return text.replace(LINK, "$1");
}
