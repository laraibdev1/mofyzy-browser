"use client"

import { X, Plus, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Tab {
  id: string
  title: string
  url: string
  favicon?: string
  isActive: boolean
  isLoading: boolean
  isSecure: boolean
}

interface TabManagerProps {
  tabs: Tab[]
  onTabSelect: (tabId: string) => void
  onTabClose: (tabId: string) => void
  onNewTab: () => void
}

export function TabManager({ tabs, onTabSelect, onTabClose, onNewTab }: TabManagerProps) {
  return (
    <div className="flex items-end bg-[#e5e5e5] dark:bg-[#2d2d30] px-2 pt-1 overflow-x-auto">
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          className={`group relative flex items-center min-w-[180px] max-w-[280px] h-9 px-3 cursor-pointer transition-all duration-200 ${
            tab.isActive
              ? "bg-white dark:bg-[#1e1e1e] border-t-2 border-blue-600 rounded-t-lg shadow-sm"
              : "bg-[#f0f0f0] dark:bg-[#3c3c3c] hover:bg-[#f5f5f5] dark:hover:bg-[#404040] rounded-t-md"
          }`}
          onClick={() => onTabSelect(tab.id)}
        >
          {/* Favicon */}
          <div className="w-4 h-4 mr-2 flex-shrink-0">
            {tab.isLoading ? (
              <div className="w-3 h-3 border border-slate-400 border-t-blue-600 rounded-full animate-spin"></div>
            ) : (
              <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-sm flex items-center justify-center text-white text-xs font-bold">
                {tab.title.charAt(0)}
              </div>
            )}
          </div>

          {/* Title */}
          <span className="flex-1 text-sm truncate text-slate-700 dark:text-slate-300 font-medium">{tab.title}</span>

          {/* Audio indicator (mock) */}
          {index === 1 && (
            <Button
              variant="ghost"
              size="sm"
              className="w-4 h-4 p-0 mr-1 opacity-70 hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <Volume2 className="w-3 h-3 text-blue-600" />
            </Button>
          )}

          {/* Close Button */}
          <Button
            variant="ghost"
            size="sm"
            className="w-5 h-5 p-0 ml-1 opacity-0 group-hover:opacity-100 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-full transition-all"
            onClick={(e) => {
              e.stopPropagation()
              onTabClose(tab.id)
            }}
          >
            <X className="w-3 h-3" />
          </Button>

          {/* Active Tab Indicator */}
          {tab.isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></div>}
        </div>
      ))}

      {/* New Tab Button */}
      <Button
        variant="ghost"
        size="sm"
        className="w-9 h-9 p-0 ml-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors flex-shrink-0"
        onClick={onNewTab}
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  )
}
