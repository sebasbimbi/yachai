"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  ficha: string;
}

export default function SesionUnificada({ ficha }: Props) {
  return (
    <article
      className="rounded-2xl p-6 md:p-10 ficha-prose ficha-screen-shell"
      style={{
        background: "#0a0a0a",
        outline: "1px solid #30463C",
        outlineOffset: -1,
      }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{ficha}</ReactMarkdown>
    </article>
  );
}
