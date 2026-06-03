"use client";

import { useEffect } from "react";

export default function SiteInteractions() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
    const year = document.querySelector<HTMLElement>("[data-year]");
    const revealItems = Array.from(document.querySelectorAll(".reveal"));

    if (year) {
      year.textContent = String(new Date().getFullYear());
    }

    const updateHeader = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 18);
    };

    const closeNavigation = () => {
      header?.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    };

    const toggleNavigation = () => {
      if (!header || !menuToggle) {
        return;
      }

      const isOpen = header.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    };

    menuToggle?.addEventListener("click", toggleNavigation);

    const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));
    navLinks.forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    let revealObserver: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16 },
      );

      revealItems.forEach((item) => revealObserver?.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    return () => {
      menuToggle?.removeEventListener("click", toggleNavigation);
      navLinks.forEach((link) => {
        link.removeEventListener("click", closeNavigation);
      });
      window.removeEventListener("scroll", updateHeader);
      revealObserver?.disconnect();
    };
  }, []);

  return null;
}
