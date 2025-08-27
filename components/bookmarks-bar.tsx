"use client"

import { Folder, MoreHorizontal, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

const bookmarks = [
  { name: "GitHub", icon: "🐙", url: "https://github.com" },
  { name: "Stack Overflow", icon: "📚", url: "https://stackoverflow.com" },
  { name: "MDN Docs", icon: "📖", url: "https://developer.mozilla.org" },
  { name: "Vercel", icon: "▲", url: "https://vercel.com" },
  { name: "TypeScript", icon: "🔷", url: "https://typescriptlang.org" },
  { name: "React", icon: "⚛️", url: "https://react.dev" },
  { name: "Tailwind", icon: "🎨", url: "https://tailwindcss.com" },
]

interface BookmarksBarProps {
  onNavigate: (url: string) => void
}

export function BookmarksBar({ onNavigate }: BookmarksBarProps) {
  return (
    <div className="flex items-center gap-1 px-3 py-1.5 bg-[#f9f9f9] dark:bg-[#2d2d30] border-b border-slate-200 dark:border-slate-700 text-sm">
      <Button
        variant="ghost"
        size="sm"
        className="h-7 px-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md text-xs transition-colors"
      >
        <Folder className="w-3 h-3 mr-1.5" />
        Bookmarks
      </Button>

      <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-2"></div>

      <div className="flex items-center gap-1 flex-1 overflow-x-auto">
        {bookmarks.map((bookmark) => (
          <Button
            key={bookmark.name}
            variant="ghost"
            size="sm"
            className="h-7 px-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md text-xs max-w-[140px] flex-shrink-0 transition-colors"
            onClick={() => onNavigate(bookmark.url)}
          >
            <span className="mr-1.5">{bookmark.icon}</span>
            <span className="truncate">{bookmark.name}</span>
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md transition-colors"
        >
          <Plus className="w-3 h-3" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md transition-colors"
        >
          <MoreHorizontal className="w-3 h-3" />
        </Button>
      </div>
    </div>
  )
}
