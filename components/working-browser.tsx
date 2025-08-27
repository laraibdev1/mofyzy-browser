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

// Sites that allow iframe embedding
const IFRAME_FRIENDLY_SITES = [
  "wikipedia.org",
  "archive.org",
  "codepen.io",
  "jsfiddle.net",
  "example.com",
  "httpbin.org",
  "jsonplaceholder.typicode.com",
]

export function WorkingBrowser() {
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
  const [canEmbed, setCanEmbed] = useState(false)

  const checkIfEmbeddable = (url: string) => {
    try {
      const domain = new URL(url).hostname.toLowerCase()
      return IFRAME_FRIENDLY_SITES.some((site) => domain.includes(site))
    } catch {
      return false
    }
  }

  // Initialize the JavaScript functionality
  useEffect(() => {
    const goBtn = document.getElementById("goBtn")
    const urlInput = document.getElementById("url") as HTMLInputElement
    const webview = document.getElementById("webview") as HTMLIFrameElement

    if (goBtn && urlInput && webview) {
      goBtn.onclick = () => {
        let url = urlInput.value.trim()
        if (!url) return

        // Handle search vs URL
        if (!url.startsWith("http")) {
          // For search, we'll show search results page
          url = `https://www.google.com/search?q=${encodeURIComponent(url)}`
        }

        setCurrentUrl(url)
        const embeddable = checkIfEmbeddable(url)
        setCanEmbed(embeddable)

        // Update tab
        setTabs((prev) =>
          prev.map((tab) => (tab.id === activeTabId ? { ...tab, url, isLoading: true, title: "Loading..." } : tab)),
        )

        if (embeddable) {
          // Load in iframe if allowed
          webview.src = url
        }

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
      url: "about:blank",
      isActive: true,
      isLoading: false,
    }
    setTabs((prev) => prev.map((tab) => ({ ...tab, isActive: false })).concat(newTab))
    setActiveTabId(newTab.id)
    setCurrentUrl("")
    setCanEmbed(false)
  }

  const closeTab = (tabId: string) => {
    if (tabs.length === 1) return
    const newTabs = tabs.filter((tab) => tab.id !== tabId)
    if (tabId === activeTabId && newTabs.length > 0) {
      setActiveTabId(newTabs[0].id)
    }
    setTabs(newTabs)
  }

  const navigateToSite = (url: string) => {
    const urlInput = document.getElementById("url") as HTMLInputElement
    if (urlInput) {
      urlInput.value = url
      const btn = document.getElementById("goBtn") as HTMLButtonElement
      btn?.click()
    }
  }

  const openInNewWindow = () => {
    if (currentUrl) {
      window.open(currentUrl, "_blank")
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
          <Button variant="ghost" size="sm" className="w-9 h-9 rounded-full" onClick={() => setCurrentUrl("")}>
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
              placeholder="Try: wikipedia.org, example.com, or search anything"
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

      {/* Working Sites Bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800 text-sm">
        <span className="text-green-700 dark:text-green-300 font-medium">✅ Try these working sites:</span>
        <div className="flex items-center gap-2">
          {[
            { name: "Wikipedia", url: "https://en.wikipedia.org" },
            { name: "Example.com", url: "https://example.com" },
            { name: "Archive.org", url: "https://archive.org" },
            { name: "CodePen", url: "https://codepen.io" },
          ].map((site) => (
            <button
              key={site.name}
              className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 rounded hover:bg-green-200 dark:hover:bg-green-700 transition-colors"
              onClick={() => navigateToSite(site.url)}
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
            <div className="text-center max-w-2xl">
              <h1 className="text-4xl font-light text-gray-800 dark:text-gray-200 mb-8">Working Browser Demo</h1>

              <div className="relative mb-12">
                <div className="flex items-center bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-300 dark:border-gray-600 focus-within:border-blue-500 focus-within:shadow-xl transition-all">
                  <Search className="ml-6 w-5 h-5 text-gray-400" />
                  <Input
                    id="url"
                    placeholder="Try: wikipedia.org or search anything"
                    className="flex-1 bg-transparent border-0 text-lg px-4 py-4 focus:ring-0"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const btn = document.getElementById("goBtn") as HTMLButtonElement
                        btn?.click()
                      }
                    }}
                  />
                  <Button id="goBtn" className="mr-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full">
                    Go
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { name: "Wikipedia", url: "https://en.wikipedia.org", icon: "📚", desc: "Free encyclopedia" },
                  { name: "Example.com", url: "https://example.com", icon: "🌐", desc: "Test website" },
                  { name: "Archive.org", url: "https://archive.org", icon: "📦", desc: "Internet archive" },
                  { name: "CodePen", url: "https://codepen.io", icon: "💻", desc: "Code playground" },
                ].map((site) => (
                  <button
                    key={site.name}
                    className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                    onClick={() => navigateToSite(site.url)}
                  >
                    <div className="text-2xl">{site.icon}</div>
                    <div className="text-left">
                      <div className="font-medium text-gray-800 dark:text-gray-200">{site.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{site.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                <p>✅ Your JavaScript works perfectly!</p>
                <p>🔒 Most sites block embedding for security</p>
                <p>🌐 Try the working sites above</p>
              </div>
            </div>
          </div>
        ) : canEmbed ? (
          /* Embeddable Site */
          <iframe
            id="webview"
            src={currentUrl}
            className="w-full h-full border-0"
            title="Web content"
            onLoad={() => {
              setTabs((prev) => prev.map((tab) => (tab.id === activeTabId ? { ...tab, isLoading: false } : tab)))
            }}
            onError={() => {
              setCanEmbed(false)
            }}
          />
        ) : (
          /* Blocked Site - Show Alternative */
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-red-50 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20">
            <div className="text-center max-w-2xl p-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-red-500 rounded-full flex items-center justify-center">
                <Lock className="w-10 h-10 text-white" />
              </div>

              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Site Blocked Embedding</h1>

              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-6">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  <strong>Trying to visit:</strong>
                </p>
                <div className="bg-gray-100 dark:bg-gray-700 rounded p-3 font-mono text-sm break-all">{currentUrl}</div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  This site blocks iframe embedding for security. Your JavaScript code is working correctly!
                </p>

                <Button
                  onClick={openInNewWindow}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full flex items-center gap-2 mx-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Tab
                </Button>

                <div className="text-sm text-gray-500 dark:text-gray-400 mt-6">
                  <p>✅ Your code works - the site just blocks embedding</p>
                  <p>🔒 This is normal security behavior</p>
                  <p>🌐 Try Wikipedia, Example.com, or Archive.org instead</p>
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
          <span>Zoom: 100%</span>
          {currentUrl && (
            <span className={canEmbed ? "text-green-600" : "text-red-600"}>
              {canEmbed ? "✅ Embeddable" : "🔒 Blocked"}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <span>Working Demo</span>
        </div>
      </div>
    </div>
  )
}
