"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";

export default function useReveal(
  ref: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
      }
    );
  }, [ref]);
}