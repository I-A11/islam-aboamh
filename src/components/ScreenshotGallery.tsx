"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Screenshot } from "@/types";

export default function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);

  const open = (i: number) => {
    setActive(i);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className="mt-5 flex flex-wrap gap-3">
        {shots.map((s, i) => (
          <li key={s.src}>
            <button
              onClick={() => open(i)}
              aria-label={`View screenshot: ${s.caption}`}
              className="overflow-hidden border border-ink-line hover:border-signal"
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={200}
                height={125}
                className="h-auto w-[200px]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        className="m-auto max-w-4xl bg-ink-raised p-3 backdrop:bg-black/70"
      >
        <Image
          src={shots[active].src}
          alt={shots[active].alt}
          width={1600}
          height={1000}
          className="h-auto w-full"
        />
        <p className="mt-2 text-sm text-paper">{shots[active].caption}</p>
      </dialog>
    </>
  );
}
