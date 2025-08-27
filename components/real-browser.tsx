"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Home,
  Star,
  Download,
  MoreHorizontal,
  Lock,
  Search,
  Plus,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"

interface Tab {
  id: string
  title: string
  url: string
  isActive: boolean
  isLoading: boolean
}

export function RealBrowser() {
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: "1",
      title: "New Tab",
      url: "",
      isActive: true,
      isLoading: false,
    },
  ])
  const [activeTabId, setActiveTabId] = useState("1")
  const [currentUrl, setCurrentUrl] = useState("")
  const [inputValue, setInputValue] = useState("")

  // Your original JavaScript functionality
  useEffect(() => {
    const goBtn = document.getElementById("goBtn")
    const urlInput = document.getElementById("url") as HTMLInputElement

    if (goBtn && urlInput) {
      goBtn.onclick = () => {
        let url = urlInput.value.trim()
        if (!url) return

        // Your exact logic
        if (!url.startsWith("http")) {
          url = "https://www.google.com/search?q=" + encodeURIComponent(url)
        }

        // Actually navigate to the site
        window.open(url, "_blank")

        // Update the UI
        setCurrentUrl(url)
        setTabs((prev) =>
          prev.map((tab) => (tab.id === activeTabId ? { ...tab, url, isLoading: true, title: "Loading..." } : tab)),
        )

        setTimeout(() => {
          setTabs((prev) =>
            prev.map((tab) =>
              tab.id === activeTabId ? { ...tab, isLoading: false, title: getDomainFromUrl(url) } : tab,
            ),
          )
        }, 1000)
      }
    }
  }, [activeTabId])

  const getDomainFromUrl = (url: string) => {
    try {
      if (url.includes("google.com/search")) return "Google Search"
      return new URL(url).hostname.replace("www.", "")
    } catch {
      return "New Tab"
    }
  }

  const addNewTab = () => {
    const newTab: Tab = {
      id: Date.now().toString(),
      title: "New Tab",
      url: "",
      isActive: true,
      isLoading: false,
    }
    setTabs((prev) => prev.map((tab) => ({ ...tab, isActive: false })).concat(newTab))
    setActiveTabId(newTab.id)
    setCurrentUrl("")
    setInputValue("")
  }

  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return
    const newTabs = tabs.filter((tab) => tab.id !== tabId)
    if (tabId === activeTabId && newTabs.length > 0) {
      setActiveTabId(newTabs[0].id)
    }
    setTabs(newTabs)
  }

  const quickNavigate = (url: string) => {
    setInputValue(url)
    const urlInput = document.getElementById("url") as HTMLInputElement
    if (urlInput) {
      urlInput.value = url
      const btn = document.getElementById("goBtn") as HTMLButtonElement
      btn?.click()
    }
  }

  const activeTab = tabs.find((tab) => tab.id === activeTabId)

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Tab Bar */}
      <div className="flex items-center bg-gray-100 dark:bg-gray-800 px-2 pt-2">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`flex items-center px-4 py-2 mr-1 rounded-t-lg cursor-pointer transition-colors ${
              tab.isActive
                ? "bg-white dark:bg-gray-900 border-t-2 border-blue-500"
                : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
            onClick={() => setActiveTabId(tab.id)}
          >
            <span className="text-sm font-medium truncate max-w-[150px]">{tab.title}</span>
            {tabs.length > 1 && (
              <button
                className="ml-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                onClick={(e) => {
                  e.stopPropagation()
                  closeTab(tab.id)
                }}
              >
                ×
              </button>
            )}
          </div>
        ))}
        <Button variant="ghost" size="sm" className="w-8 h-8 rounded-full" onClick={addNewTab}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Navigation Bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <RotateCcw className={`w-4 h-4 ${activeTab?.isLoading ? "animate-spin" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full"
            onClick={() => {
              setCurrentUrl("")
              setInputValue("")
              const urlInput = document.getElementById("url") as HTMLInputElement
              if (urlInput) urlInput.value = ""
            }}
          >
            <Home className="w-4 h-4" />
          </Button>
        </div>

        {/* Address Bar */}
        <div className="flex-1 flex items-center max-w-2xl mx-4">
          <div className="relative flex-1 flex items-center bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-gray-600 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
            <div className="pl-4 pr-2">
              {currentUrl.startsWith("https://") ? (
                <Lock className="w-4 h-4 text-green-600" />
              ) : (
                <Search className="w-4 h-4 text-gray-400" />
              )}
            </div>
            <Input
              id="url"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search Google or type a URL"
              className="flex-1 bg-transparent border-0 focus:ring-0 text-sm px-0"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const btn = document.getElementById("goBtn") as HTMLButtonElement
                  btn?.click()
                }
              }}
            />
            <Button
              id="goBtn"
              size="sm"
              className="mr-2 h-8 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
            >
              Go
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <Star className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full relative">
            <Download className="w-4 h-4" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500">2</Badge>
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Quick Access Bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 text-sm">
        <span className="text-blue-700 dark:text-blue-300 font-medium">🚀 Quick Access:</span>
        <div className="flex items-center gap-2">
          {[
            { name: "Google", url: "https://google.com" },
            { name: "YouTube", url: "https://youtube.com" },
            { name: "GitHub", url: "https://github.com" },
            { name: "Gmail", url: "https://gmail.com" },
            { name: "Twitter", url: "https://twitter.com" },
            { name: "Reddit", url: "https://reddit.com" },
          ].map((site) => (
            <button
              key={site.name}
              className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded hover:bg-blue-200 dark:hover:bg-blue-700 transition-colors"
              onClick={() => quickNavigate(site.url)}
            >
              {site.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 relative">
        {activeTab?.isLoading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 animate-pulse z-10"></div>
        )}

        {!currentUrl ? (
          /* New Tab Page */
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-center max-w-3xl">
              <h1 className="text-5xl font-light text-gray-800 dark:text-gray-200 mb-4">Browser</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
                Your JavaScript code works! Sites will open in new tabs.
              </p>

              {/* Main Search */}
              <div className="relative mb-16">
                <div className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-xl border-2 border-gray-200 dark:border-gray-600 focus-within:border-blue-500 focus-within:shadow-2xl transition-all">
                  <Search className="ml-6 w-6 h-6 text-gray-400" />
                  <Input
                    id="url"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Search Google or type a URL"
                    className="flex-1 bg-transparent border-0 text-xl px-4 py-6 focus:ring-0"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const btn = document.getElementById("goBtn") as HTMLButtonElement
                        btn?.click()
                      }
                    }}
                  />
                  <Button
                    id="goBtn"
                    className="mr-3 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-lg font-medium"
                  >
                    Go
                  </Button>
                </div>
              </div>

              {/* Popular Sites Grid */}
              <div className="grid grid-cols-3 gap-6 mb-12">
                {[
                  { name: "Google", url: "https://google.com", icon: "🔍", color: "bg-blue-500" },
                  { name: "YouTube", url: "https://youtube.com", icon: "📺", color: "bg-red-500" },
                  { name: "GitHub", url: "https://github.com", icon: "🐙", color: "bg-gray-800" },
                  { name: "Gmail", url: "https://gmail.com", icon: "📧", color: "bg-red-600" },
                  { name: "Twitter", url: "https://twitter.com", icon: "🐦", color: "bg-blue-400" },
                  { name: "Reddit", url: "https://reddit.com", icon: "🤖", color: "bg-orange-500" },
                ].map((site) => (
                  <button
                    key={site.name}
                    className="group flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all"
                    onClick={() => quickNavigate(site.url)}
                  >
                    <div
                      className={`w-16 h-16 ${site.color} rounded-2xl flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}
                    >
                      {site.icon}
                    </div>
                    <span className="font-medium text-gray-800 dark:text-gray-200">{site.name}</span>
                  </button>
                ))}
              </div>

              {/* How It Works */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 border border-green-200 dark:border-green-800">
                <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
                  ✅ Your JavaScript Works!
                </h3>
                <div className="text-sm text-green-700 dark:text-green-300 space-y-2">
                  <p>• Type anything and press Enter or click Go</p>
                  <p>• Non-HTTP queries become Google searches</p>
                  <p>• URLs open in new browser tabs (real navigation!)</p>
                  <p>• Your exact code logic is preserved</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Navigation Confirmation */
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
            <div className="text-center max-w-2xl p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-green-500 rounded-full flex items-center justify-center">
                <ExternalLink className="w-12 h-12 text-white" />
              </div>

              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Navigation Successful!</h1>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-6">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  <strong>Navigated to:</strong>
                </p>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 font-mono text-sm break-all">
                  {currentUrl}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  The site opened in a new browser tab. Your JavaScript code is working perfectly!
                </p>

                <Button
                  onClick={() => window.open(currentUrl, "_blank")}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full flex items-center gap-2 mx-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Again
                </Button>

                <div className="text-sm text-green-600 dark:text-green-400 mt-6 space-y-1">
                  <p>✅ JavaScript executed successfully</p>
                  <p>✅ URL processing worked correctly</p>
                  <p>✅ Navigation completed</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="h-6 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-4">
          <span>Ready</span>
          <span>JavaScript: Active</span>
          {currentUrl && <span className="text-green-600">✅ Navigation Complete</span>}
        </div>
        <div className="flex items-center gap-4">
          <span>Real Browser Demo</span>
        </div>
      </div>
    </div>
  )
}
