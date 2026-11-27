
import { useEffect, useState } from "react";

export function useTypewriter(words, speed = 65, pause = 1800) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!words?.length) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout;

    const animate = () => {
      const currentWord = words[wordIndex];

      if (!deleting) {
        charIndex++;
        setTyped(currentWord.substring(0, charIndex));

        if (charIndex >= currentWord.length) {
          deleting = true;
          timeout = setTimeout(animate, pause);
          return;
        }

        timeout = setTimeout(animate, speed);
      } else {
        charIndex--;
        setTyped(currentWord.substring(0, charIndex));

        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }

        timeout = setTimeout(animate, speed / 2);
      }
    };

    timeout = setTimeout(animate, speed);

    return () => clearTimeout(timeout);
  }, [words, speed, pause]);

  return typed;
}
