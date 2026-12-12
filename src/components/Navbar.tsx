import { BRAND_ASSETS } from '../data/viewbookData';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2d3560] bg-[#0d1020]/96 text-[#e8ecf5]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:px-10">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 sm:gap-3 font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
        >
          <img
            src={BRAND_ASSETS.lockupSrc}
            alt={BRAND_ASSETS.lockupAlt}
            className="h-8 w-auto shrink-0 object-contain sm:h-10"
          />
          <span className="truncate">Our CPE Journey</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#cfd6ee] lg:gap-7"
        >
          <a
            href="#intro"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#f2c14e] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
          >
            Intro
          </a>
          <a
            href="#weeks"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#4cc9f0] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
          >
            Weeks 01–15
          </a>
          <a
            href="#final-project"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#f2c14e] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
          >
            Final Project
          </a>
          <a
            href="#to-our-juniors"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6be38f] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
          >
            To our juniors
          </a>
          <a
            href="#team"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#ff4d6d] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4cc9f0]"
          >
            Members
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href="#weeks"
            className="inline-flex items-center justify-center rounded-lg bg-[#f2c14e] px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-[#0d1020] whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#ffd670] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc9f0]"
          >
            Explore Weeks
          </a>
        </div>
      </div>
    </header>
  );
}
