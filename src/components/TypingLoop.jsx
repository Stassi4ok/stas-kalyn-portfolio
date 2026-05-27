import { useEffect, useState } from "react";

const words = [
  "CyberSecurity",
  "React",
  "Full-Stack",
  "UI/UX",
  "Backend",
];

export default function TypingLoop() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let timeout;

    if (!isDeleting) {
      // друк
      timeout = setTimeout(() => {
        setText(currentWord.slice(0, text.length + 1));
      }, 100);

      // пауза
      if (text === currentWord) {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1500);
      }
    } else {
      // видалення
      timeout = setTimeout(() => {
        setText(currentWord.slice(0, text.length - 1));
      }, 50);

      // наступне слово
      if (text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <h1 className="text-5xl font-bold text-white">
      I do{" "}
      <span className="">
        {text}
        <span className="animate-pulse">|</span>
      </span>
    </h1>
  );
}