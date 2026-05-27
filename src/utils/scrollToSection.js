export function scrollToSection(container, id) {
  const el = document.getElementById(id);

  if (!container || !el) return;

  container.scrollTo({
    top: el.offsetTop,
    behavior: "smooth",
  });
}

export const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];