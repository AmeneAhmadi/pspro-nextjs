"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import clsx from "clsx";

export default function HeaderDesktopSearch() {
  const [expanded, setExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);
  const router = useRouter();

  //handle outside click
  useEffect(() => {
    function handleClickOutside(event) {
      //if click was outside search
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setExpanded(false); //close search
      }
    }

    // add listener to document
    document.addEventListener("mousedown", handleClickOutside);

    // clear listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  //handle search query
  const handleSearch = () => {
    if (searchQuery.trim()) {
      //forward to search page with search query
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setExpanded(false); //close search box after search
      setSearchQuery("");//clear search box
    }
  };

  //recognize Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      ref={searchRef}
      className={clsx(
        "flex items-center justify-between bg-[var(--light-gray)] py-1 px-2 rounded-xl gap-2 mt-1.5",
        " overflow-hidden transition-all duration-1000",
        expanded ? "w-[96%] absolute right-6 z-[60] " : "w-[200px]"
      )}
    >
      <FaMagnifyingGlass
        size={20}
        className="cursor-pointer"
        onClick={handleSearch}
      />

      <input
        type="text"
        name="search"
        placeholder="جستجو ..."
        value={searchQuery}
        onChange={(e)=>setSearchQuery(e.target.value)}//update state
        onKeyDown={handleKeyDown}
        onFocus={() => setExpanded(true)}
        className="border-0 w-full rounded-xl p-1 outline-0 bg-transparent placeholder:text-xs"
      />

      {expanded && (
        <div className="cursor-pointer" onClick={() => setExpanded(false)}>
          <IoIosClose size={30} />
        </div>
      )}
    </div>
  );
}
