import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { HeaderTone } from "./fx/HeaderTone";

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 backdrop-blur-md">
      <HeaderTone />
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 sm:px-8 md:px-12">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Karan Singh
        </Link>
        <nav className="flex items-center gap-8 text-[15px]">
          <NavLinks />
          <MobileMenu />
        </nav>
      </div>
    </header>
  );
}
