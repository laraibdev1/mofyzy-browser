"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, RotateCcw, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"

export function BrowserInterface() {
  const [url, setUrl] = useState("https://example.com")
  const [isLoading, setIsLoading] = useState(false)

  const handleGo = () => {
    setIsLoading(true)
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000)
  }

  const handleRefresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 800)
  }

  return (
    <div className="w-full max-w-6xl mx-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-2xl shadow-2xl shadow-slate-200/50 dark:shadow-slate-900/50 overflow-hidden">
      {/* Navigation Bar */}
      <div className="flex items-center gap-3 p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-700/50">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            disabled={isLoading}
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Go back</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            disabled={isLoading}
          >
            <ArrowRight className="h-4 w-4" />
            <span className="sr-only">Go forward</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RotateCcw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            <span className="sr-only">Refresh</span>
          </Button>
        </div>

        {/* URL Input and Go Button */}
        <div className="flex-1 flex items-center gap-2 max-w-2xl mx-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              id="url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGo()}
              placeholder="Enter URL or search..."
              className="pl-10 h-10 bg-slate-50/80 dark:bg-slate-800/80 border-slate-200/50 dark:border-slate-600/50 rounded-full focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all"
            />
          </div>
          <Button
            id="goBtn"
            onClick={handleGo}
            disabled={isLoading}
            className="h-10 px-6 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-full shadow-lg shadow-blue-500/25 transition-all"
          >
            {isLoading ? (
              <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "Go"
            )}
          </Button>
        </div>

        {/* Theme Toggle */}
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>

      {/* Web Content Area */}
      <div className="relative h-[600px] bg-white dark:bg-slate-900">
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="flex flex-col items-center gap-3">
              <div className="h-8 w-8 border-3 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
              <p className="text-sm text-slate-600 dark:text-slate-400">Loading...</p>
            </div>
          </div>
        )}

        <iframe
          id="webview"
          src="about:blank"
          className="w-full h-full border-0 bg-white dark:bg-slate-900"
          title="Web content"
        />

        {/* Placeholder content when no URL is loaded */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
          <div className="text-center space-y-4 max-w-md">
            <div className="h-16 w-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Search className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">Welcome to Browser</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Enter a URL in the address bar above to start browsing, or search for anything you&apos;d like to find.
            </p>
            <div className="flex flex-wrap gap-2 justify-center pt-4">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-600/50 hover:bg-white dark:hover:bg-slate-700"
                onClick={() => {
                  setUrl("https://google.com")
                  handleGo()
                }}
              >
                Google
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-600/50 hover:bg-white dark:hover:bg-slate-700"
                onClick={() => {
                  setUrl("https://github.com")
                  handleGo()
                }}
              >
                GitHub
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-600/50 hover:bg-white dark:hover:bg-slate-700"
                onClick={() => {
                  setUrl("https://vercel.com")
                  handleGo()
                }}
              >
                Vercel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
