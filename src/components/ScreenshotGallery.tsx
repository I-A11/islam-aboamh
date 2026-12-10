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
      <ul className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
        {shots.map((s, i) => (
          <li key={s.src}>
            <button
              onClick={() => open(i)}
              aria-label={`View screenshot: ${s.caption}`}
              className="relative block h-32 w-52 overflow-hidden border border-ink-line hover:border-signal"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="208px"
                className="object-cover object-top"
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
          className="mx-auto h-auto max-h-[80vh] w-auto object-contain"
        />
        <p className="mt-2 text-center text-sm text-paper">
          {shots[active].caption}
        </p>
      </dialog>
    </>
  );
}
