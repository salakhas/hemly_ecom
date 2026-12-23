"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { VscChevronDown, VscClose } from "react-icons/vsc";
import { useClickOutside } from "../hooks/useClickOutside";
import { FiShoppingCart } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";

export default function DesktopNavbarClient({ collections }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchBarRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);

  const showSearchDropdown =
    isSearchDropdownOpen && searchQuery.trim().length > 0;
  const [searchResults, setSearchResults] = useState([]);

  useClickOutside(dropdownRef, () => setIsDropdownOpen(false), isDropdownOpen);
  useClickOutside(
    searchBarRef,
    () => setIsSearchDropdownOpen(false),
    isSearchDropdownOpen
  );

  return (
    <div className="px-[100px] py-6 flex items-center justify-between bg-white">
      <div className="flex gap-[40px] items-center">
        <h1 className="font-cormorant text-3xl font-bold uppercase tracking-[0.18em] text-black">
          Hemly
        </h1>

        <div className="flex items-center gap-[20px]">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen((open) => !open)}
              aria-expanded={isDropdownOpen}
              className="flex items-center cursor-pointer"
            >
              <p className="text-black font-inter p-1">Shop</p>
              <VscChevronDown color="black" />
            </button>

            {isDropdownOpen && (
              <ul
                ref={dropdownRef}
                className="absolute left-0 top-full mt-2 p-1 min-w-[150px] bg-white shadow-lg rounded-[10px] z-10"
              >
                <li>
                  <Link
                    className="block px-[10px] py-2 hover:bg-gray-100 rounded-[8px] transition duration-[0.01s] ease-in-out  text-black font-inter"
                    href="/shop"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    All
                  </Link>
                </li>
                {collections.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/shop/${c.handle}`}
                      onClick={() => setIsDropdownOpen(false)}
                      className="block px-[12px] rounded-[8px] hover:bg-gray-100 transition duration-[0.01s] py-2 text-black"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link
            className="text-black font-inter p-1 whitespace-nowrap"
            href="/sale"
          >
            Featured
          </Link>
          <Link
            className="text-black font-inter p-1 whitespace-nowrap"
            href="/arrivals"
          >
            New Arrivals
          </Link>
        </div>
      </div>

      <div className="flex items-center w-full justify-end gap-[40px]">
        {" "}
        <label
          htmlFor="searchElem"
          onClick={() => {
            if (searchQuery.trim()) setIsSearchDropdownOpen(true);
          }}
          className="w-[50%]  relative h-[48px] max-w-[577px] rounded-[50px] bg-gray94 flex items-center focus-within:border-gray-500  hover:focus-within:ring-2 caret-gray-500 text-gray-500 hover:focus-within:ring-gray-500/30 hover:border-gray-500 hover:ring-1 hover:ring-gray-500/30 transition duration-[0.02s] focus-within:ring-2 focus-within:ring-gray-500/30 "
        >
          <img className="w-6 h-6  ml-4 mr-3" src={"/SearchIcon.svg"} />

          <input
            id="searchElem"
            name="searchElem"
            ref={searchBarRef}
            type="search"
            className="w-full h-[48px] rounded-tr-[50px] rounded-br-[50px] focus:outline-none focus:ring-0"
            value={searchQuery}
            placeholder="Search for products..."
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={(e) => {
              setIsFocused(true);
              setIsSearchDropdownOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setIsSearchDropdownOpen(false);
              if (e.key === "ArrowDown") setIsSearchDropdownOpen(true);
            }}
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setSearchQuery("");
                searchBarRef.current?.focus();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-black cursor-pointer"
            >
              <VscClose />
            </button>
          )}
          {showSearchDropdown && (
            <div className="absolute w-full bg-white shadow-lg top-[64px]">
              <ul
                id="search-results"
                className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl"
              >
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <li key={p.id}>{/* result row */}</li>
                  ))
                ) : (
                  <li className="px-5 py-4 text-sm text-neutral-500">
                    No results for “{searchQuery.trim()}”
                  </li>
                )}
              </ul>
            </div>
          )}
        </label>
        <div className="flex items-center gap-[14px]">
          <button id="cart_button" onClick={() => {}}>
            <FiShoppingCart size={24} color="black" />
          </button>
          <button id="profile_button" onClick={() => {}}>
            <CgProfile size={24} color="black" />
          </button>
        </div>
      </div>
    </div>
  );
}
