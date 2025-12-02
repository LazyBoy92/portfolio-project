"use client";

import React, { useEffect, useRef, useState } from "react";

type Props = {
  texts: string[];                 // array of strings to cycle through
  speed?: number;                  // ms per char when typing
  deleteSpeed?: number;            // ms per char when deleting
  pauseAfterType?: number;         // ms pause after full text typed
  pauseAfterDelete?: number;       // ms pause after fully deleted
  loop?: boolean;                  // continue cycling
  className?: string;
};

export default function Typewriter({
  texts,
  speed = 80,
  deleteSpeed = 40,
  pauseAfterType = 900,
  pauseAfterDelete = 400,
  loop = true,
  className = "",
}: Props) {
  const [display, setDisplay] = useState("");
  const strIndexRef = useRef(0);      // which string in texts
  const charIndexRef = useRef(0);     // current char position in active string
  const directionRef = useRef<1 | -1>(1); // 1 typing, -1 deleting
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    // reset state when texts change
    strIndexRef.current = 0;
    charIndexRef.current = 0;
    directionRef.current = 1;
    setDisplay("");
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const tick = () => {
      if (!mountedRef.current) return;
      const current = texts[strIndexRef.current] ?? "";
      if (directionRef.current === 1) {
        // typing
        if (charIndexRef.current < current.length) {
          charIndexRef.current += 1;
          setDisplay(current.slice(0, charIndexRef.current));
          timerRef.current = window.setTimeout(tick, speed);
        } else {
          // finished typing
          if (loop) {
            timerRef.current = window.setTimeout(() => {
              directionRef.current = -1;
              tick();
            }, pauseAfterType);
          }
        }
      } else {
        // deleting
        if (charIndexRef.current > 0) {
          charIndexRef.current -= 1;
          setDisplay(current.slice(0, charIndexRef.current));
          timerRef.current = window.setTimeout(tick, deleteSpeed);
        } else {
          // finished deleting -> move to next string
          strIndexRef.current = (strIndexRef.current + 1) % texts.length;
          if (loop) {
            timerRef.current = window.setTimeout(() => {
              directionRef.current = 1;
              tick();
            }, pauseAfterDelete);
          }
        }
      }
    };

    // start after small delay
    timerRef.current = window.setTimeout(tick, 200);

    return () => {
      mountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    // re-run only when texts or timing props change
  }, [JSON.stringify(texts), speed, deleteSpeed, pauseAfterType, pauseAfterDelete, loop]);

  return (
    <span className={className} aria-label={texts.join(" / ")}>
      {display}
      <span className="typewriter-cursor" aria-hidden />
    </span>
  );
}