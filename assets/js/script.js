document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-navigation");
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    navigation.classList.remove("is-open");
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
      navigation.classList.toggle("is-open", !open);
    });
    navigation.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  }

  // Galería ampliable
  const images = Array.from(document.querySelectorAll(
    ".gallery-interior img, .gallery-patio img, .single-photo, .hero-image img"
  ));
  if (!images.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Fotografía ampliada");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Cerrar fotografía">×</button>
    <button class="lightbox-prev" type="button" aria-label="Fotografía anterior">‹</button>
    <figure class="lightbox-figure">
      <img class="lightbox-image" src="" alt="">
      <figcaption class="lightbox-caption"></figcaption>
    </figure>
    <button class="lightbox-next" type="button" aria-label="Fotografía siguiente">›</button>`;
  document.body.appendChild(lightbox);

  const large = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");
  const close = lightbox.querySelector(".lightbox-close");
  let index = 0;
  let priorFocus = null;

  const show = n => {
    index = (n + images.length) % images.length;
    large.src = images[index].currentSrc || images[index].src;
    large.alt = images[index].alt || "Fotografía de Depa Centro";
    caption.textContent = images[index].alt || "";
  };
  const open = n => {
    priorFocus = document.activeElement;
    show(n);
    lightbox.classList.add("is-visible");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    close.focus();
  };
  const shut = () => {
    lightbox.classList.remove("is-visible");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    large.src = "";
    if (priorFocus) priorFocus.focus();
  };

  images.forEach((img, i) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", `Ampliar fotografía: ${img.alt}`);
    img.addEventListener("click", () => open(i));
    img.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
  });
  close.addEventListener("click", shut);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) shut(); });
  document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("is-visible")) return;
    if (e.key === "Escape") shut();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
});
