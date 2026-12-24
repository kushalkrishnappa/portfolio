"use client";
import { useRef, useState } from "react";
import { profile } from "@/data/profile";

export default function CopyEmail() {
  const link = useRef<HTMLAnchorElement>(null);
  const [copied, setCopied] = useState("");

  const copy = async () => {
    // a pending clipboard permission prompt can leave writeText unsettled forever: fall back after 1 s
    try {
      await Promise.race([
        navigator.clipboard.writeText(profile.email),
        new Promise((_, reject) => setTimeout(reject, 1000)),
      ]);
      setCopied("Copied");
    } catch {
      if (link.current) getSelection()?.selectAllChildren(link.current);
      setCopied("Selected: press Ctrl/Cmd+C");
    }
  };

  return (
    <>
      <a id="email" ref={link} href={`mailto:${profile.email}`}>{profile.email}</a>
      <button id="copy" type="button" onClick={copy}>Copy</button>{" "}
      <span id="copied" className="mono" aria-live="polite">{copied}</span>
    </>
  );
}
