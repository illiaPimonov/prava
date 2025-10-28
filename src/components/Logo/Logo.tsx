import React from "react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-label="Логотип"
      role="img"
      className={className}
    >
      {/* пример формы; вставь свой <path> из Figma/дизайна */}
      <path
        d="M4 16h24M16 4v24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
