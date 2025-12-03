import React, { useState, useEffect } from 'react';
import { Input } from "@/app/components/ui/input";         
import { Search, X } from "lucide-react";

type SearchInputProps = {
  onSearch: (value: string) => void;  
  placeholder?: string;              
};

export default function SearchInput({
  onSearch,
  placeholder = "Search products...",
}: SearchInputProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 400);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <Input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="pl-11 pr-10 h-12 rounded-xl border-slate-200 bg-white shadow-sm focus:border-indigo-300 focus:ring-indigo-200 transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => setValue('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
