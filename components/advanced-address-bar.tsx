"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Lock, Globe, Star, Shield, Search, Clock, Bookmark, TrendingUp, Mic, Camera } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface AddressBarProps {
  url: string
  isSecure: boolean
  isLoading: boolean
  onUrlChange: (url: string) => void
}

interface Suggestion {
  type: "search" | "url" | "history" | "bookmark"
  text: string
  url?: string
  icon: React.ReactNode
}

export function AdvancedAddressBar({ url, isSecure, isLoading, onUrlChange }: AddressBarProps) {
  const [inputValue, setInputValue] = useState(url)
  const [isFocused, setIsFocused] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mockSuggestions: Suggestion[] = [
      { type: "search", text: "react typescript tutorial", icon: <Search className="w-4 h-4" /> },
      { type: "search", text: "react hooks guide", icon: <Search className="w-4 h-4" /> },
      { type: "url", text: "github.com", url: "https://github.com", icon: <Globe className="w-4 h-4" /> },
      {
        type: "history",
        text: "Stack Overflow - React Questions",
        url: "https://stackoverflow.com",
        icon: <Clock className="w-4 h-4" />,
      },
      {
        type: "bookmark",
        text: "MDN Web Docs",
        url: "https://developer.mozilla.org",
        icon: <Bookmark className="w-4 h-4" />,
      },
      { type: "search", text: "typescript best practices", icon: <TrendingUp className="w-4 h-4" /> },
    ]

    if (inputValue && isFocused) {
      const filtered = mockSuggestions.filter((s) => s.text.toLowerCase().includes(inputValue.toLowerCase()))
      setSuggestions(filtered.slice(0, 6))
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
    }
    setSelectedSuggestion(-1)
  }, [inputValue, isFocused])

  const handleSubmit = (value?: string) => {
    const finalValue = value || inputValue
    if (finalValue.trim()) {
      onUrlChange(finalValue)
      setShowSuggestions(false)
      inputRef.current?.blur()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (selectedSuggestion >= 0 && suggestions[selectedSuggestion]) {
        const suggestion = suggestions[selectedSuggestion]
        handleSubmit(suggestion.url || suggestion.text)
      } else {
        handleSubmit()
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedSuggestion((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedSuggestion((prev) => (prev > 0 ? prev - 1 : -1))
    } else if (e.key === "Escape") {
      setShowSuggestions(false)
      setSelectedSuggestion(-1)
    }
  }

  const handleSuggestionClick = (suggestion: Suggestion) => {
    handleSubmit(suggestion.url || suggestion.text)
  }

  const getSecurityInfo = () => {
    if (!url || url === "edge://newtab") return null

    if (isSecure) {
      return (
        <div className="flex items-center gap-1 text-green-600">
          <Lock className="w-4 h-4" />
          <span className="text-xs font-medium">Secure</span>
        </div>
      )
    } else {
      return (
        <div className="flex items-center gap-1 text-amber-600">
          <Globe className="w-4 h-4" />
          <span className="text-xs font-medium">Not secure</span>
        </div>
      )
    }
  }

  return (
    <div className="relative">
      <div
        className={`relative flex items-center bg-white dark:bg-[#3c3c3c] rounded-xl border-2 transition-all duration-200 ${
          isFocused
            ? "border-blue-500 shadow-lg shadow-blue-500/20 ring-4 ring-blue-500/10"
            : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500"
        }`}
      >
        {/* Security Indicator */}
        <div className="flex items-center pl-4 pr-2">
          {getSecurityInfo() || <Search className="w-4 h-4 text-slate-400" />}
        </div>

        {/* URL Input */}
        <Input
          id="url"
          ref={inputRef}
          type="text"
          value={isFocused ? inputValue : url}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => {
            setIsFocused(true)
            setInputValue(url)
            inputRef.current?.select()
          }}
          onBlur={() => {
            // Delay blur to allow suggestion clicks
            setTimeout(() => {
              if (!suggestionsRef.current?.contains(document.activeElement)) {
                setIsFocused(false)
                setShowSuggestions(false)
              }
            }, 150)
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search or enter web address"
          className="flex-1 border-0 bg-transparent focus:ring-0 focus:outline-none text-sm px-0 placeholder:text-slate-400"
        />

        {/* Action Buttons */}
        <div className="flex items-center pr-3 gap-1">
          {!isFocused && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="w-7 h-7 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md transition-colors"
              >
                <Star className="w-3 h-3 text-amber-500" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-7 h-7 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md transition-colors"
              >
                <Shield className="w-3 h-3 text-green-600" />
              </Button>
            </>
          )}

          {isFocused && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="w-7 h-7 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md transition-colors"
              >
                <Mic className="w-3 h-3 text-blue-600" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-7 h-7 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md transition-colors"
              >
                <Camera className="w-3 h-3 text-purple-600" />
              </Button>
              <Button
                id="goBtn"
                size="sm"
                onClick={() => handleSubmit()}
                className="h-7 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg transition-all shadow-md"
              >
                Go
              </Button>
            </>
          )}
        </div>

        {/* Loading Progress */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-600 rounded-b-xl overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse transition-all duration-1000"
              style={{ width: "70%" }}
            ></div>
          </div>
        )}
      </div>

      {/* Advanced Suggestions Dropdown */}
      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#2d2d30] rounded-xl border border-slate-200 dark:border-slate-600 shadow-2xl z-50 overflow-hidden"
        >
          <div className="p-2">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                  index === selectedSuggestion
                    ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700"
                    : "hover:bg-slate-50 dark:hover:bg-slate-700"
                }`}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <div className="text-slate-400">{suggestion.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{suggestion.text}</div>
                  {suggestion.url && <div className="text-xs text-slate-500 dark:text-slate-400">{suggestion.url}</div>}
                </div>
                <Badge
                  variant="secondary"
                  className="text-xs capitalize bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                >
                  {suggestion.type}
                </Badge>
              </div>
            ))}
          </div>

          {/* Search Engine Options */}
          <div className="border-t border-slate-200 dark:border-slate-600 p-2">
            <div className="text-xs text-slate-500 dark:text-slate-400 px-3 py-2">Search with:</div>
            <div className="flex gap-2">
              {[
                { name: "Google", color: "bg-blue-500" },
                { name: "Bing", color: "bg-green-500" },
                { name: "DuckDuckGo", color: "bg-orange-500" },
              ].map((engine) => (
                <Button
                  key={engine.name}
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-xs hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                  onClick={() => handleSubmit(`${engine.name.toLowerCase()}: ${inputValue}`)}
                >
                  <div className={`w-3 h-3 ${engine.color} rounded-full mr-2`}></div>
                  {engine.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
