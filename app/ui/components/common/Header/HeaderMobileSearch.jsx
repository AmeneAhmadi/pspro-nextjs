"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaMagnifyingGlass } from "react-icons/fa6";

export default function HeaderMobileSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="flex justify-between px-2 items-center gap-2 py-2 border border-gray-200 rounded-xl">
      <input
        type="text"
        name="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="کالای موردنظر خود را جستجو کنید..."
        className="border-0 w-full rounded-xl p-1 bg-transparent outline-0 placeholder:text-xs placeholder:text-gray-900"
      />
      <FaMagnifyingGlass
        size={20}
        className="cursor-pointer text-gray-500 hover:text-gray-800"
        onClick={handleSearch}
      />
    </div>
  );
}
