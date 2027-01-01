"use client";

import { useEffect, useState } from "react";

const WORDS = ["Frontend Developer", "UI/UX Designer", "React Developer"];

/**
 * Types the role under the headline, mirroring the reference site. The first
 * word is rendered on the server so the headline is never empty before hydration.
 */
export function TypingWord() {
  const [text, setText] = useState(WORDS[0]);
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = WORDS[index];

    if (!deleting && text === word) {
      const hold = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(hold);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((current) => (current + 1) % WORDS.length);
      return;
    }

    const tick = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? 40 : 80,
    );
    return () => clearTimeout(tick);
  }, [text, deleting, index]);

  return (
    <>
      {text}
      <span className="animate-pulse text-[#7c3aed]">|</span>
    </>
  );
}
