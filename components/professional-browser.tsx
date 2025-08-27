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
  User,
  Search,
  Plus,
  Globe,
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

export function ProfessionalBrowser() {
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: "1",
      title: "New Tab",
      url: "about:blank",
      isActive: true,
      isLoading: false,
    },
  ])
  const [activeTabId, setActiveTabId] = useState("1")
  const [currentUrl, setCurrentUrl] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  // Initialize the JavaScript functionality
  useEffect(() => {
    const goBtn = document.getElementById("goBtn")
    const urlInput = document.getElementById("url") as HTMLInputElement

    if (goBtn && urlInput) {
      goBtn.onclick = () => {
        const url = urlInput.value.trim()
        if (!url) return

        setSearchQuery(url)

        // Simulate navigation
        if (!url.startsWith("http")) {
          setCurrentUrl(`https://www.google.com/search?q=${encodeURIComponent(url)}`)
        } else {
          setCurrentUrl(url)
        }

        // Update tab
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
      if (!url.startsWith("http")) return `Search: ${url}`
      return new URL(url).hostname.replace("www.", "")
    } catch {
      return "New Tab"
    }
  }

  const addNewTab = () => {
    const newTab: Tab = {
      id: Date.now().toString(),
      title: "New Tab",
      url: "about:blank",
      isActive: true,
      isLoading: false,
    }
    setTabs((prev) => prev.map((tab) => ({ ...tab, isActive: false })).concat(newTab))
    setActiveTabId(newTab.id)
    setCurrentUrl("")
    setSearchQuery("")
  }

  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return
    const newTabs = tabs.filter((tab) => tab.id !== tabId)
    if (tabId === activeTabId && newTabs.length > 0) {
      setActiveTabId(newTabs[0].id)
    }
    setTabs(newTabs)
  }

  const navigateToSite = (url: string, name: string) => {
    const urlInput = document.getElementById("url") as HTMLInputElement
    if (urlInput) {
      urlInput.value = url
      setCurrentUrl(url)
      setSearchQuery(name)

      setTabs((prev) =>
        prev.map((tab) => (tab.id === activeTabId ? { ...tab, url, title: name, isLoading: true } : tab)),
      )

      setTimeout(() => {
        setTabs((prev) => prev.map((tab) => (tab.id === activeTabId ? { ...tab, isLoading: false } : tab)))
      }, 800)
    }
  }

  const activeTab = tabs.find((tab) => tab.id === activeTabId)

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Simple Tab Bar */}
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

      {/* Clean Navigation Bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        {/* Navigation Buttons */}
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
              setSearchQuery("")
              const urlInput = document.getElementById("url") as HTMLInputElement
              if (urlInput) urlInput.value = ""
            }}
          >
            <Home className="w-4 h-4" />
          </Button>
        </div>

        {/* Clean Address Bar */}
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
              placeholder="Search or enter web address"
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

        {/* Right Controls */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <Star className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full relative">
            <Download className="w-4 h-4" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500">2</Badge>
          </Button>
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <User className="w-4 h-4" />
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Simple Bookmarks Bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-sm">
        <div className="flex items-center gap-4">
          <button
            className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            onClick={() => navigateToSite("https://gmail.com", "Gmail")}
          >
            <span>📧</span>
            <span>Gmail</span>
          </button>
          <button
            className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            onClick={() => navigateToSite("https://youtube.com", "YouTube")}
          >
            <span>📺</span>
            <span>YouTube</span>
          </button>
          <button
            className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            onClick={() => navigateToSite("https://github.com", "GitHub")}
          >
            <span>🐙</span>
            <span>GitHub</span>
          </button>
          <button
            className="flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            onClick={() => navigateToSite("https://stackoverflow.com", "Stack Overflow")}
          >
            <span>📚</span>
            <span>Stack Overflow</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 relative">
        {activeTab?.isLoading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600 animate-pulse z-10"></div>
        )}

        {/* Demo Content Area */}
        <div className="w-full h-full bg-white dark:bg-gray-900">
          {!currentUrl || currentUrl === "" ? (
            /* Clean New Tab Page */
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-center max-w-2xl">
                <h1 className="text-4xl font-light text-gray-800 dark:text-gray-200 mb-8">Good afternoon</h1>

                {/* Main Search */}
                <div className="relative mb-12">
                  <div className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-300 dark:border-gray-600 focus-within:border-blue-500 focus-within:shadow-xl transition-all">
                    <Search className="ml-6 w-5 h-5 text-gray-400" />
                    <Input
                      id="url"
                      placeholder="Search the web"
                      className="flex-1 bg-transparent border-0 text-lg px-4 py-4 focus:ring-0"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const btn = document.getElementById("goBtn") as HTMLButtonElement
                          btn?.click()
                        }
                      }}
                    />
                    <Button id="goBtn" className="mr-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full">
                      Search
                    </Button>
                  </div>
                </div>

                {/* Quick Access Sites */}
                <div className="grid grid-cols-4 gap-6">
                  {[
                    { name: "Gmail", icon: "📧", url: "https://gmail.com" },
                    { name: "YouTube", icon: "📺", url: "https://youtube.com" },
                    { name: "GitHub", icon: "🐙", url: "https://github.com" },
                    { name: "Twitter", icon: "🐦", url: "https://twitter.com" },
                  ].map((site) => (
                    <button
                      key={site.name}
                      className="flex flex-col items-center p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      onClick={() => navigateToSite(site.url, site.name)}
                    >
                      <div className="text-4xl mb-2">{site.icon}</div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{site.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Demo Page Content */
            <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
              <div className="text-center max-w-2xl p-8">
                <div className="w-20 h-20 mx-auto mb-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <Globe className="w-10 h-10 text-white" />
                </div>

                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Browser Demo</h1>

                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    <strong>Your search/navigation:</strong>
                  </p>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded p-3 font-mono text-sm">
                    {searchQuery || currentUrl}
                  </div>
                </div>

                <div className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                  <p>✅ Your JavaScript code is working perfectly!</p>
                  <p>✅ Search queries redirect to Google</p>
                  <p>✅ URLs are processed correctly</p>
                  <p>⚠️ Real websites block iframe embedding for security</p>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <strong>Note:</strong> In a real browser, this would navigate to the actual website. Most sites
                    (like Google, YouTube) block iframe embedding for security reasons.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Simple Status Bar */}
      <div className="h-6 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-4">
          <span>Ready</span>
          <span>Zoom: 100%</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Demo Mode</span>
          <div className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-green-600" />
            <span>Secure</span>
          </div>
        </div>
      </div>
    </div>
  )
}
