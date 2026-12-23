import { Logo } from "@/components/icons";
import { navLinks } from "@/lib/content";
import Link from "next/link";
import MobileMenu from "./mobile-menu";

export default function SiteHeader() {
  return (
    <header className="v-container flex items-center justify-between pt-7 pb-8 lg:pt-22 lg:pb-14">
      <Link href="/" aria-label="W. home">
        <Logo className="w-11.25 lg:w-16" />
      </Link>

      <nav aria-label="Main" className="hidden sm:block">
        <ul className="flex gap-10 text-dark-grayish-blue">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a className="block v-link-red" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <MobileMenu />
    </header>
  );
}
