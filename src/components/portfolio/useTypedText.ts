import { useEffect, useState } from "react";

export function useTypedText(words: string[], typeMs = 80, holdMs = 1400, eraseMs = 40) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");

  useEffect(() => {
    const word = words[index % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "type") {
      if (text.length < word.length) {
        t = setTimeout(() => setText(word.slice(0, text.length + 1)), typeMs);
      } else {
        t = setTimeout(() => setPhase("erase"), holdMs);
      }
    } else if (phase === "erase") {
      if (text.length > 0) {
        t = setTimeout(() => setText(word.slice(0, text.length - 1)), eraseMs);
      } else {
        setIndex((i) => i + 1);
        setPhase("type");
      }
    }
    return () => clearTimeout(t!);
  }, [text, phase, index, words, typeMs, holdMs, eraseMs]);

  return text;
}
