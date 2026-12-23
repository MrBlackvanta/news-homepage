"use client";

import { CloseIcon, MenuIcon } from "@/components/icons";
import { navLinks } from "@/lib/content";
import { useEffect, useRef, useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const toggle = toggleRef.current;
    const { scrollY } = window;
    const { style } = document.body;
    style.position = "fixed";
    style.insetInline = "0";
    style.top = `${-scrollY}px`;
    dialog.showModal();

    const desktop = window.matchMedia("(min-width: 40rem)");
    const closeOnDesktop = (change: MediaQueryListEvent) => {
      if (change.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
      style.position = "";
      style.insetInline = "";
      style.top = "";
      window.scrollTo({ top: scrollY, behavior: "instant" });
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="sm:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="-my-2 block py-2"
      >
        <MenuIcon className="w-10" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Main menu"
        onClose={close}
        className="size-full max-h-none max-w-none overflow-clip bg-transparent text-very-dark-blue transition-[display,overlay] transition-discrete duration-300 backdrop:bg-transparent motion-reduce:transition-none"
      >
        <div
          className={`relative ml-auto h-full w-64 overflow-y-auto bg-off-white px-6 pt-6.75 transition-transform duration-300 motion-reduce:transition-none starting:translate-x-full ${open ? "" : "translate-x-full"}`}
        >
          <button type="button" onClick={close} className="ml-auto block">
            <CloseIcon className="w-7.5" />
            <span className="sr-only">Close menu</span>
          </button>

          <nav aria-label="Main" className="mt-18.75">
            <ul className="text-subtitle">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    className="block py-3 v-link-red"
                    href={href}
                    onClick={close}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={close}
          className={`absolute inset-0 -z-10 cursor-default bg-very-dark-blue/50 transition-opacity duration-300 motion-reduce:transition-none starting:opacity-0 ${open ? "" : "opacity-0"}`}
        />
      </dialog>
    </div>
  );
}
