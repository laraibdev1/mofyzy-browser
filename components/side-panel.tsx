"use client"

import {
  X,
  Star,
  History,
  Download,
  Search,
  Folder,
  Clock,
  FileDown,
  Settings,
  Shield,
  Palette,
  Globe,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

interface SidePanelProps {
  type: "bookmarks" | "history" | "downloads" | "settings"
  onClose: () => void
}

export function SidePanel({ type, onClose }: SidePanelProps) {
  const renderContent = () => {
    switch (type) {
      case "bookmarks":
        return (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search bookmarks"
                className="pl-10 h-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-600 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors">
                <Folder className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Bookmarks Bar</span>
              </div>
              <div className="space-y-1 ml-6">
                {[
                  { name: "GitHub", url: "github.com", icon: "🐙" },
                  { name: "Stack Overflow", url: "stackoverflow.com", icon: "📚" },
                  { name: "MDN Docs", url: "developer.mozilla.org", icon: "📖" },
                  { name: "React Documentation", url: "react.dev", icon: "⚛️" },
                  { name: "TypeScript Handbook", url: "typescriptlang.org", icon: "🔷" },
                ].map((bookmark) => (
                  <div
                    key={bookmark.name}
                    className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <span className="text-sm">{bookmark.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{bookmark.name}</div>
                      <div className="text-xs text-slate-500 truncate">{bookmark.url}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "history":
        return (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search history"
                className="pl-10 h-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-600 rounded-lg"
              />
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Today</div>
                {[
                  { title: "GitHub - Microsoft Edge", url: "github.com", time: "2:30 PM" },
                  { title: "Stack Overflow", url: "stackoverflow.com", time: "1:45 PM" },
                  { title: "TypeScript Documentation", url: "typescriptlang.org", time: "12:20 PM" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{item.title}</div>
                      <div className="text-xs text-slate-500 truncate">{item.url}</div>
                    </div>
                    <div className="text-xs text-slate-400">{item.time}</div>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Yesterday</div>
                {[
                  { title: "React Documentation", url: "react.dev", time: "4:15 PM" },
                  { title: "Tailwind CSS", url: "tailwindcss.com", time: "3:30 PM" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                  >
                    <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{item.title}</div>
                      <div className="text-xs text-slate-500 truncate">{item.url}</div>
                    </div>
                    <div className="text-xs text-slate-400">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case "downloads":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Downloads</h3>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
              >
                Clear all
              </Button>
            </div>

            <div className="space-y-3">
              {[
                { name: "presentation.pdf", size: "2.4 MB", status: "completed", progress: 100, time: "Just now" },
                { name: "video-tutorial.mp4", size: "156 MB", status: "downloading", progress: 65, time: "2 min left" },
                { name: "design-assets.zip", size: "45 MB", status: "completed", progress: 100, time: "5 min ago" },
              ].map((download, i) => (
                <div
                  key={i}
                  className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <FileDown className="w-8 h-8 text-blue-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{download.name}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-2">
                        <span>{download.size}</span>
                        <span>•</span>
                        <span>{download.time}</span>
                      </div>
                      {download.status === "downloading" && (
                        <div className="mt-2">
                          <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-1.5">
                            <div
                              className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${download.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-8 h-8 p-0 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case "settings":
        return (
          <div className="space-y-6">
            {/* Privacy & Security */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-600" />
                <h3 className="text-sm font-semibold">Privacy & Security</h3>
              </div>
              <div className="space-y-3 ml-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Block trackers</div>
                    <div className="text-xs text-slate-500">Prevent websites from tracking you</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">HTTPS-Only Mode</div>
                    <div className="text-xs text-slate-500">Always use secure connections</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Clear browsing data</div>
                    <div className="text-xs text-slate-500">Remove cookies, cache, and history</div>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 px-3 text-xs bg-transparent">
                    Clear
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            {/* Appearance */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-semibold">Appearance</h3>
              </div>
              <div className="space-y-3 ml-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Dark mode</div>
                    <div className="text-xs text-slate-500">Use dark theme</div>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Show bookmarks bar</div>
                    <div className="text-xs text-slate-500">Always show bookmarks</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Compact tabs</div>
                    <div className="text-xs text-slate-500">Reduce tab height</div>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>

            <Separator />

            {/* General */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold">General</h3>
              </div>
              <div className="space-y-3 ml-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Default search engine</div>
                    <div className="text-xs text-slate-500">Google</div>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 px-3 text-xs bg-transparent">
                    Change
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Homepage</div>
                    <div className="text-xs text-slate-500">New Tab</div>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 px-3 text-xs bg-transparent">
                    Set
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Downloads location</div>
                    <div className="text-xs text-slate-500">~/Downloads</div>
                  </div>
                  <Button variant="outline" size="sm" className="h-7 px-3 text-xs bg-transparent">
                    Browse
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            {/* Notifications */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-orange-600" />
                <h3 className="text-sm font-semibold">Notifications</h3>
              </div>
              <div className="space-y-3 ml-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Desktop notifications</div>
                    <div className="text-xs text-slate-500">Show browser notifications</div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Download notifications</div>
                    <div className="text-xs text-slate-500">Notify when downloads complete</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  const getTitle = () => {
    switch (type) {
      case "bookmarks":
        return "Bookmarks"
      case "history":
        return "History"
      case "downloads":
        return "Downloads"
      case "settings":
        return "Settings"
    }
  }

  const getIcon = () => {
    switch (type) {
      case "bookmarks":
        return <Star className="w-4 h-4" />
      case "history":
        return <History className="w-4 h-4" />
      case "downloads":
        return <Download className="w-4 h-4" />
      case "settings":
        return <Settings className="w-4 h-4" />
    }
  }

  return (
    <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-[#1e1e1e] border-l border-slate-200 dark:border-slate-700 shadow-2xl z-10">
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          {getIcon()}
          <h2 className="font-semibold">{getTitle()}</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-8 h-8 p-0 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md"
          onClick={onClose}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="h-[calc(100%-4rem)]">
        <div className="p-4">{renderContent()}</div>
      </ScrollArea>
    </div>
  )
}
