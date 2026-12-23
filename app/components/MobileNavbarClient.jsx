"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { VscMenu, VscClose, VscChevronDown } from "react-icons/vsc";
import { FiShoppingCart, FiSearch } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";

const formatPrice = ({ amount, currencyCode }) =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));

export default function MobileNavbarClient({ collections, products = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const searchButtonRef = useRef(null);

  const trimmed = query.trim();
  const searchResults = trimmed
    ? products
        .filter((p) => p.title.toLowerCase().includes(trimmed.toLowerCase()))
        .slice(0, 20)
    : [];

  const closeMenu = () => {
    setIsOpen(false);
    setIsShopOpen(false);
    menuButtonRef.current?.focus();
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setQuery("");
    searchButtonRef.current?.focus();
  };

  const openMenu = () => {
    setIsSearchOpen(false); // only one panel at a time
    setIsOpen(true);
  };

  const openSearch = () => {
    setIsOpen(false);
    setIsShopOpen(false);
    setIsSearchOpen(true);
  };

  const isAnyPanelOpen = isOpen || isSearchOpen;

  // While a panel is open: Escape closes it, and the page behind can't scroll
  useEffect(() => {
    if (!isAnyPanelOpen) return;

    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (isSearchOpen) closeSearch();
      else closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isAnyPanelOpen, isSearchOpen]);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  const linkClass =
    "block rounded-lg px-3 py-3 font-inter text-base text-black hover:bg-gray-100";

  return (
    <div className="flex items-center justify-between px-4 py-4">
      <div className="flex items-center gap-3">
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={openMenu}
          className="p-1 text-black"
        >
          <VscMenu size={24} />
        </button>
        <Link
          href="/"
          className="font-cormorant text-2xl font-bold uppercase tracking-[0.18em] text-black"
        >
          Hemly
        </Link>
      </div>

      <div className="flex items-center gap-4 text-black">
        <button
          ref={searchButtonRef}
          type="button"
          aria-label="Search"
          aria-expanded={isSearchOpen}
          onClick={openSearch}
        >
          <FiSearch size={22} />
        </button>
        <button type="button" aria-label="Cart">
          <FiShoppingCart size={22} />
        </button>
        <button
          id="mobile_profile_button"
          aria-label="mobile_profile_button"
          onClick={() => {}}
        >
          <CgProfile size={22} color="black" />
        </button>
      </div>

      {/* Dimmed backdrop */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        inert={!isOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-[80%] max-w-[320px] flex-col bg-white p-5 shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-cormorant text-2xl font-semibold uppercase tracking-[0.18em] text-black">
            Hemly
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="p-1 text-black"
          >
            <VscClose size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <button
            type="button"
            aria-expanded={isShopOpen}
            onClick={() => setIsShopOpen((open) => !open)}
            className={`${linkClass} flex w-full items-center justify-between`}
          >
            Shop
            <VscChevronDown
              className={`transition-transform ${
                isShopOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isShopOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              className="fixed inset-0 z-50 flex h-dvh flex-col bg-white animate-[search-in_220ms_ease-out] motion-reduce:animate-none"
            >
              <ul className="mb-2 ml-3 border-l border-neutral-200 pl-2">
                <li>
                  <Link href="/shop" onClick={closeMenu} className={linkClass}>
                    All
                  </Link>
                </li>
                {collections.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/shop/${c.handle}`}
                      onClick={closeMenu}
                      className={linkClass}
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link href="/shop/featured" onClick={closeMenu} className={linkClass}>
            Featured
          </Link>
          <Link href="/arrivals" onClick={closeMenu} className={linkClass}>
            New Arrivals
          </Link>
        </nav>
      </aside>

      {/* Full-screen search */}
      {isSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          className="fixed inset-0 z-50 flex h-dvh flex-col bg-white"
        >
          <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
            <input
              autoFocus
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 flex-1 rounded-full bg-gray94 px-4 font-inter text-base text-black outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              className="font-inter text-sm text-black"
            >
              Cancel
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-2">
            {!trimmed ? (
              <p className="px-1 py-4 font-inter text-sm text-neutral-500">
                Search for hoodies, tees, and more.
              </p>
            ) : searchResults.length > 0 ? (
              <ul>
                {searchResults.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/product/${p.handle}`}
                      onClick={closeSearch}
                      className="flex items-center gap-3 rounded-lg px-1 py-2 hover:bg-gray-100"
                    >
                      <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded bg-neutral-100">
                        {p.featuredImage && (
                          <Image
                            src={p.featuredImage.url}
                            alt={p.featuredImage.altText ?? p.title}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-inter text-sm text-black">
                          {p.title}
                        </p>
                        <p className="font-inter text-sm text-neutral-600">
                          {formatPrice(p.priceRange.minVariantPrice)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-1 py-4 font-inter text-sm text-neutral-500">
                No results for “{trimmed}”
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
