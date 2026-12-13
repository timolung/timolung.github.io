import { useEffect, useState } from "react";
import { sites, type SiteLink } from "./sites.ts";

export function App() {
  return (
    <div className="flex min-h-full flex-col bg-bg text-text">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14">
        <header className="mb-8 sm:mb-12">
          <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Timo's Vibecoded Corner
          </h1>
          <p className="mt-3 max-w-xl text-sm text-text-muted sm:text-base">
            Free with the help of GitHub Pages &amp; Google Sheets. I ain't paying a dime.
          </p>
        </header>
        <CardGrid />
      </main>
      <footer className="border-t border-border px-4 py-6 text-center text-xs text-sage-600">
        The Lung Family
      </footer>
    </div>
  );
}

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-border bg-bg/95 px-4 backdrop-blur">
      <a
        href="#top"
        onClick={() => setMenuOpen(false)}
        className="group flex items-center gap-2 font-display text-base font-medium tracking-tight text-text transition-colors duration-200 hover:text-accent"
      >
        <span
          aria-hidden
          className="block h-7 w-7 bg-accent transition-all duration-200 ease-out group-hover:scale-110 group-hover:bg-accent-hover group-active:scale-95"
          style={{
            maskImage: "url(/sites/logo.png)",
            WebkitMaskImage: "url(/sites/logo.png)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <span>Shay &amp; Timo</span>
      </a>

      {/* Desktop nav */}
      <nav className="hidden items-center gap-5 text-sm text-text-muted md:flex">
        {sites.map((s) => (
          <a
            key={s.slug}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-accent"
          >
            {s.title}
          </a>
        ))}
      </nav>

      {/* Mobile hamburger — three bars morph into an X when open. */}
      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-text transition-colors duration-200 hover:border-accent-border hover:text-accent active:scale-95 md:hidden"
      >
        <span className="relative block h-4 w-5">
          <span
            className={
              "absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-200 ease-out " +
              (menuOpen ? "top-[7px] rotate-45" : "top-0")
            }
          />
          <span
            className={
              "absolute left-0 top-[7px] block h-0.5 w-5 bg-current transition-opacity duration-200 ease-out " +
              (menuOpen ? "opacity-0" : "opacity-100")
            }
          />
          <span
            className={
              "absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-200 ease-out " +
              (menuOpen ? "top-[7px] -rotate-45" : "top-[14px]")
            }
          />
        </span>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-border bg-surface shadow-md md:hidden">
          <nav className="flex flex-col">
            {sites.map((s) => (
              <a
                key={s.slug}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="border-t border-border px-4 py-3 text-sm text-text transition-colors hover:bg-surface-raised hover:text-accent"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function CardGrid() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sites.map((s) => (
        <li key={s.slug}>
          <Card site={s} />
        </li>
      ))}
    </ul>
  );
}

function Card({ site }: { site: SiteLink }) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const describedOpen = canHover ? hover : open;

  function handleTouchClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (canHover) return;
    if (!open) {
      e.preventDefault();
      setOpen(true);
    }
  }

  return (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={handleTouchClick}
      onBlur={() => setOpen(false)}
      className="group relative block aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface transition duration-200 ease-out hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md active:translate-y-0 active:scale-[0.99]"
    >
      <CardImage site={site} />

      {/* Gradient scrim — warm charcoal, keeps title legible over any image */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      {/* Blur layer: a dedicated frosted-glass strip across the bottom
          half, faded via a vertical mask so the blur grades smoothly
          into the sharp top of the image instead of ending at a hard
          seam. Opacity fades in on hover. Pointer events disabled so
          clicks still hit the parent anchor. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
        style={{
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          maskImage:
            "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h2 className="font-display text-xl font-medium text-sage-50 drop-shadow-sm">
          {site.title}
        </h2>
        <p
          className={
            "mt-1 text-sm text-sage-50/90 drop-shadow-sm transition-all duration-200 " +
            (describedOpen
              ? "max-h-24 opacity-100"
              : "max-h-0 overflow-hidden opacity-0")
          }
        >
          {site.description}
        </p>
      </div>
    </a>
  );
}

function CardImage({ site }: { site: SiteLink }) {
  // Image hover treatment: slight darken + slow zoom. Image itself
  // stays sharp — the blur-behind-text comes from a backdrop-filter
  // on the title strip below, so the subject of the photo remains
  // recognizable while the text reads as the focal point.
  const hoverEffect =
    "transition-[transform,filter] duration-500 ease-out " +
    "group-hover:scale-105 group-hover:brightness-[0.85]";

  if (!site.image) {
    const initial = site.title.charAt(0).toUpperCase();
    return (
      <div
        className={
          "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface-raised to-surface " +
          hoverEffect
        }
      >
        <span className="font-display text-6xl font-semibold text-border-hover">
          {initial}
        </span>
      </div>
    );
  }
  const fit = site.imageFit ?? "cover";
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={site.image}
        alt=""
        loading="lazy"
        style={{ objectPosition: site.imagePosition ?? "center" }}
        className={
          "h-full w-full " +
          hoverEffect +
          " " +
          (fit === "contain" ? "object-contain p-8" : "object-cover")
        }
      />
    </div>
  );
}
