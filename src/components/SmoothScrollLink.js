"use client";

const HEADER_OFFSET = 56;

export function scrollToSection(href) {
  const id = href.replace("#", "");
  const element = document.getElementById(id);

  if (!element) return;

  const top =
    element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

  window.scrollTo({ top, behavior: "smooth" });
}

export default function SmoothScrollLink({
  href,
  children,
  className = "",
  onClick,
}) {
  const handleClick = (event) => {
    event.preventDefault();
    scrollToSection(href);
    onClick?.();
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
