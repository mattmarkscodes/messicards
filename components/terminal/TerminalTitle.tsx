'use client';

import { useEffect, useState } from 'react';

const words = ['MESSI', 'GOAT', 'KING'];

export function TerminalTitle({ enabled }: { enabled: boolean }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (!enabled) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number;
    let word = 0;
    let length = words[0].length;
    let deleting = true;

    function step() {
      if (deleting) {
        length -= 1;
        setText(words[word].slice(0, length));
        if (length === 0) {
          word = (word + 1) % words.length;
          deleting = false;
        }
        timer = window.setTimeout(step, length === 0 ? 230 : 85);
      } else {
        length += 1;
        setText(words[word].slice(0, length));
        if (length === words[word].length) deleting = true;
        timer = window.setTimeout(step, deleting ? 3200 : 140);
      }
    }

    function restart() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        word = 0;
        length = words[0].length;
        deleting = true;
        setText(words[0]);
        if (!motion.matches) timer = window.setTimeout(step, 3200);
      }, 0);
    }

    restart();
    motion.addEventListener('change', restart);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', restart);
    };
  }, [enabled]);

  return <h1 id="terminal-title" aria-label="Messi">
    {enabled ? text : words[0]}
    <span className="terminal-title-caret" aria-hidden="true">_</span>
  </h1>;
}
