import React, {useState, useEffect, useRef} from "react";
import "./TypewriterBio.scss";

/**
 * Cycles through an array of strings with a typewriter effect:
 * types the text out, pauses for `pauseDuration` ms so it can be read,
 * deletes it, then moves to the next string. Loops forever.
 */
export default function TypewriterBio({
  texts,
  typingSpeed = 28,
  deletingSpeed = 16,
  pauseDuration = 10000,
  className = ""
}) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!texts || texts.length === 0) {
      return undefined;
    }

    const currentFullText = texts[textIndex % texts.length];

    // Fully typed -> wait, then start deleting
    if (!isDeleting && displayText === currentFullText) {
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(timeoutRef.current);
    }

    // Fully deleted -> move to next text
    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTextIndex(prev => (prev + 1) % texts.length);
      return undefined;
    }

    // Otherwise keep typing or deleting one character at a time
    timeoutRef.current = setTimeout(
      () => {
        const nextLength = displayText.length + (isDeleting ? -1 : 1);
        setDisplayText(currentFullText.substring(0, nextLength));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayText, isDeleting, textIndex, texts]);

  return (
    <span className={`typewriter-bio ${className}`}>
      {displayText}
      <span className="typewriter-cursor">|</span>
    </span>
  );
}
