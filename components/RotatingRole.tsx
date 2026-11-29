"use client";
import { useEffect, useState } from "react";

/** Types out each role in turn. */
export default function RotatingRole({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (roles.length < 2) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((i + 1) % roles.length);
    } else
      t = setTimeout(
        () => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)),
        deleting ? 35 : 70
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  return <span className="caret">{text}</span>;
}
