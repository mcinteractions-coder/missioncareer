import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function SantaPose({ pose }: { pose: number }) {
  return (
    <svg viewBox="0 0 140 160" className={`section-santa-art section-santa-pose-${pose}`} aria-hidden="true">
      <g fill="var(--christmas-red)" stroke="var(--christmas-cranberry)" strokeWidth="2">
        <path d="M43 92 Q70 74 97 92 L105 132 Q70 145 35 132Z" />
        <path d={pose === 0 ? "M45 99 Q25 90 24 61 L12 64 Q13 102 40 115Z" : pose === 1 ? "M44 98 L16 121 L25 132 L52 116Z" : "M45 99 Q25 92 17 105 L19 118 Q40 116 53 111Z"} />
        <path d={pose === 2 ? "M95 100 Q114 93 121 64 L133 70 Q126 108 101 117Z" : "M95 99 Q116 98 127 117 L116 128 L90 115Z"} />
      </g>
      <path d="M44 131 L42 150 H62 L65 136 M80 136 L82 150 H102 L97 131" fill="var(--christmas-cranberry)" />
      <path d="M35 151 Q45 143 63 148 V158 H34Z M80 148 Q98 143 109 152 V158 H80Z" fill="var(--foreground)" />
      <path d="M36 123 Q70 131 103 123" stroke="var(--christmas-ivory)" strokeWidth="9" fill="none" />
      <path d="M39 114 H101" stroke="var(--christmas-cranberry)" strokeWidth="10" />
      <rect x="62" y="108" width="17" height="14" rx="2" fill="var(--christmas-gold)" />
      <circle cx="70" cy="65" r="29" fill="#f5c3a0" />
      <path d="M41 68 Q37 106 70 111 Q106 100 99 68 Q87 80 70 75 Q55 81 41 68Z" fill="var(--christmas-ivory)" />
      <path d="M42 44 Q51 7 79 12 Q102 15 110 35 Q89 24 77 39Z" fill="var(--christmas-red)" />
      <path d="M43 44 Q68 34 97 43" stroke="var(--christmas-ivory)" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="34" r="9" fill="var(--christmas-ivory)" />
      <path d="M54 56 Q59 52 63 55 M78 55 Q83 52 87 56" stroke="var(--christmas-cranberry)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="70" cy="65" rx="7" ry="5" fill="#e9a086" />
      <path d="M62 79 Q70 86 79 78" stroke="var(--christmas-cranberry)" strokeWidth="3" fill="none" strokeLinecap="round" />
      {pose === 0 && <circle cx="20" cy="60" r="10" fill="var(--christmas-ivory)" />}
      {pose === 1 && <g><rect x="13" y="109" width="41" height="30" rx="4" fill="var(--christmas-gold)" /><path d="M33 109 V139 M13 121 H54" stroke="var(--christmas-red)" strokeWidth="5" /></g>}
      {pose === 2 && <g fill="var(--christmas-gold)"><path d="M123 47 l4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1Z" /></g>}
      {pose === 3 && <g><path d="M14 106 Q32 96 63 113 V141 Q34 125 14 133Z M63 113 Q94 96 124 106 V133 Q94 125 63 141Z" fill="var(--christmas-gold)" /><path d="M63 114 V139" stroke="var(--christmas-cranberry)" strokeWidth="3" /></g>}
    </svg>
  );
}

export function SantaPoses() {
  const [sections, setSections] = useState<HTMLElement[]>([]);
  useEffect(() => {
    const collect = () => {
      const next = Array.from(document.querySelectorAll<HTMLElement>(".theme-christmas section[id], .theme-christmas footer"));
      setSections(previous => previous.length === next.length && previous.every((item, index) => item === next[index]) ? previous : next);
    };
    collect();
    const observer = new MutationObserver(collect);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return <>{sections.map((section, index) => createPortal(
    <span className={`section-santa section-santa-${index % 2}`} aria-hidden="true"><SantaPose pose={index % 4} /></span>, section, `santa-${index}`,
  ))}</>;
}