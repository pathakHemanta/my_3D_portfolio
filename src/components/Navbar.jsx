import { useRef, useState } from "react";
import { navLinks } from "../constants";
import menu from "../assets/menu.svg";
import close from "../assets/close.svg";
import { styles } from "../styles";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  function handleKey(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      trigger.current.focus();
    }
  }

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-0 z-20 bg-primary/90 backdrop-blur-md"
      onKeyDown={handleKey}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className={`${styles.paddingX} mx-auto flex h-20 max-w-7xl items-center justify-between`}
      >
        <a href="#top" className="flex items-center gap-2 font-bold" onClick={() => setOpen(false)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-9 w-9 shrink-0 rounded bg-brand fill-white"
          >
            <path d="M7 4h4.5v11.5h13V4H29v28h-4.5V20h-13v12H7z" />
          </svg>
          Hemanta Pathak
        </a>
        <button
          ref={trigger}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          className="p-3 md:hidden"
          onClick={() => setOpen(!open)}
        >
          <img src={open ? close : menu} alt="" width="24" height="24" />
        </button>
        <ul
          id="navigation"
          className={`${open ? "flex" : "hidden"} absolute top-20 inset-x-0 flex-col bg-primary px-6 pb-5 md:static md:flex md:flex-row md:gap-7 md:bg-transparent md:p-0`}
        >
          {navLinks.map(({ id, title }) => (
            <li key={id}>
              <a
                className="block py-3 font-medium text-secondary hover:text-white"
                href={`#${id}`}
                onClick={() => setOpen(false)}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
