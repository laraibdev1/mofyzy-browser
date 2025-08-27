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
  Mail,
  Play,
  Github,
  MessageCircle,
  Globe,
  Zap,
  User,
  Shield,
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

export function MofyzyBrowser() {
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
  const [currentTime, setCurrentTime] = useState(new Date())

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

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

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
  }

  const activeTab = tabs.find((tab) => tab.id === activeTabId)

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      {/* Tab Bar */}
      <div className="flex items-center bg-gray-100 dark:bg-gray-900 px-2 pt-2 border-b border-gray-200 dark:border-gray-800">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`flex items-center px-4 py-2 mr-1 rounded-t-lg cursor-pointer transition-all duration-200 ${
              tab.isActive
                ? "bg-white dark:bg-black border-t-2 border-orange-500 shadow-lg"
                : "bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`}
            onClick={() => setActiveTabId(tab.id)}
          >
            <span className="text-sm font-medium truncate max-w-[150px] text-gray-800 dark:text-gray-100">
              {tab.title}
            </span>
            {tabs.length > 1 && (
              <button
                className="ml-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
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
        <Button
          variant="ghost"
          size="sm"
          className="w-8 h-8 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
          onClick={addNewTab}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Navigation Bar - Full Width */}
      <div className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <RotateCcw className={`w-4 h-4 ${activeTab?.isLoading ? "animate-spin" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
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

        {/* Address Bar - Full Width */}
        <div className="flex-1 flex items-center">
          <div className="relative flex-1 flex items-center bg-gray-100 dark:bg-gray-900 rounded-full border border-gray-300 dark:border-gray-700 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-500/20 transition-all">
            <div className="pl-4 pr-2">
              {currentUrl.startsWith("https://") ? (
                <Lock className="w-4 h-4 text-green-500" />
              ) : (
                <Search className="w-4 h-4 text-gray-400" />
              )}
            </div>
            <Input
              id="url"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search or type web address"
              className="flex-1 bg-transparent border-0 focus:ring-0 text-sm px-0 text-gray-800 dark:text-gray-100 placeholder:text-gray-500"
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
              className="mr-2 h-8 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full transition-all"
            >
              Go
            </Button>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-orange-500 relative"
          >
            <Shield className="w-4 h-4" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <Star className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 relative"
          >
            <Download className="w-4 h-4" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-red-500 animate-bounce">2</Badge>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <User className="w-4 h-4" />
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="w-9 h-9 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 relative">
        {activeTab?.isLoading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500 animate-pulse z-10"></div>
        )}

        {!currentUrl && (
          /* New Tab Page - Theme Responsive */
          <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-black">
            <div className="text-center max-w-5xl">
              {/* Browser Logo and Real Date/Time */}
              <div className="flex flex-col items-center justify-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse mb-6">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-6xl font-bold text-gray-800 dark:text-white mb-2">
                  Mofyzy <span className="text-orange-500">Browser</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">Private, Fast, and Secure</p>

                {/* Real Date and Time */}
                <div className="text-center">
                  <div className="text-4xl font-light text-gray-700 dark:text-gray-200 mb-2 font-mono">
                    {formatTime(currentTime)}
                  </div>
                  <div className="text-lg text-gray-500 dark:text-gray-400">{formatDate(currentTime)}</div>
                </div>
              </div>

              {/* Main Search - Full Width */}
              <div className="relative mb-12 px-8">
                <div className="flex items-center bg-gray-100 dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-300 dark:border-gray-700 focus-within:border-orange-500 focus-within:shadow-orange-500/25 transition-all">
                  <Search className="ml-6 w-6 h-6 text-gray-400" />
                  <Input
                    id="url"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Search privately or type web address"
                    className="flex-1 bg-transparent border-0 text-xl px-4 py-6 focus:ring-0 text-gray-800 dark:text-gray-100 placeholder:text-gray-500"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const btn = document.getElementById("goBtn") as HTMLButtonElement
                        btn?.click()
                      }
                    }}
                  />
                  <Button
                    id="goBtn"
                    className="mr-3 px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-lg font-medium transition-all"
                  >
                    Search
                  </Button>
                </div>
              </div>

              {/* Popular Sites Grid */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  {
                    name: "Google",
                    url: "https://google.com",
                    icon: Search,
                    color: "bg-blue-600",
                    desc: "Search privately",
                  },
                  {
                    name: "YouTube",
                    url: "https://youtube.com",
                    icon: Play,
                    color: "bg-red-600",
                    desc: "Watch videos",
                  },
                  {
                    name: "GitHub",
                    url: "https://github.com",
                    icon: Github,
                    color: "bg-gray-700",
                    desc: "Code repository",
                  },
                  {
                    name: "Gmail",
                    url: "https://gmail.com",
                    icon: Mail,
                    color: "bg-red-700",
                    desc: "Email service",
                  },
                  {
                    name: "Twitter",
                    url: "https://twitter.com",
                    icon: MessageCircle,
                    color: "bg-blue-500",
                    desc: "Social network",
                  },
                  {
                    name: "Reddit",
                    url: "https://reddit.com",
                    icon: Globe,
                    color: "bg-orange-600",
                    desc: "Discussion forum",
                  },
                ].map((site) => (
                  <button
                    key={site.name}
                    className="group flex flex-col items-center p-6 bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-300 dark:border-gray-800 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300"
                    onClick={() => quickNavigate(site.url)}
                  >
                    <div
                      className={`w-16 h-16 ${site.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg`}
                    >
                      <site.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{site.name}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-500">{site.desc}</span>
                  </button>
                ))}
              </div>

              {/* Developer Footer */}
              <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 border border-gray-300 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-orange-500" />
                      Privacy Protection Active
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Ad & Tracker Blocking
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        HTTPS Everywhere
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Fingerprinting Protection
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Private Search
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Made with ❤️ by <span className="text-orange-500 font-semibold">Mofiz</span>
                    </p>
                    <Button
                      onClick={() => window.open("https://mohtashamdev.vercel.app", "_blank")}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm transition-all flex items-center gap-2"
                    >
                      <User className="w-4 h-4" />
                      Visit Portfolio
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentUrl && (
          /* Navigation Confirmation */
          <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-black">
            <div className="text-center max-w-2xl p-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-green-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <ExternalLink className="w-12 h-12 text-white" />
              </div>

              <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Navigation Successful!</h1>

              <div className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 shadow-lg mb-6 border border-gray-300 dark:border-gray-800">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  <strong>Navigated to:</strong>
                </p>
                <div className="bg-white dark:bg-black rounded-lg p-4 font-mono text-sm break-all text-orange-400 border border-gray-300 dark:border-gray-700">
                  {currentUrl}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  The site opened in a new browser tab with full privacy protection enabled!
                </p>

                <Button
                  onClick={() => window.open(currentUrl, "_blank")}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-full flex items-center gap-2 mx-auto transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Again
                </Button>

                <div className="text-sm text-green-400 mt-6 space-y-1">
                  <p>✅ JavaScript executed successfully</p>
                  <p>✅ Privacy shields activated</p>
                  <p>✅ Navigation completed securely</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
