"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Lock, Globe, Star, Shield } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface AddressBarProps {
  url: string
  isSecure: boolean
  isLoading: boolean
  onUrlChange: (url: string) => void
}

export function AddressBar({ url, isSecure, isLoading, onUrlChange }: AddressBarProps) {
  const [inputValue, setInputValue] = useState(url)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    if (inputValue.trim()) {
      const finalUrl = inputValue.startsWith("http") ? inputValue : `https://${inputValue}`
      onUrlChange(finalUrl)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit()
      inputRef.current?.blur()
    }
  }

  return (
    <div
      className={`relative flex items-center bg-white dark:bg-[#3c3c3c] rounded-lg border transition-all ${
        isFocused
          ? "border-blue-500 shadow-lg shadow-blue-500/20"
          : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500"
      }`}
    >
      {/* Security Indicator */}
      <div className="flex items-center pl-3 pr-2">
        {isSecure ? <Lock className="w-4 h-4 text-green-600" /> : <Globe className="w-4 h-4 text-slate-500" />}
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
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        placeholder="Search or enter web address"
        className="flex-1 border-0 bg-transparent focus:ring-0 focus:outline-none text-sm px-0"
      />

      {/* Action Buttons */}
      <div className="flex items-center pr-2 gap-1">
        {!isFocused && (
          <>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded"
            >
              <Star className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0 hover:bg-slate-100 dark:hover:bg-slate-600 rounded"
            >
              <Shield className="w-3 h-3 text-green-600" />
            </Button>
          </>
        )}

        {isFocused && (
          <Button
            id="goBtn"
            size="sm"
            onClick={handleSubmit}
            className="h-6 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded"
          >
            Go
          </Button>
        )}
      </div>

      {/* Loading Progress */}
      {isLoading && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-600 rounded-b-lg overflow-hidden">
          <div className="h-full bg-blue-600 animate-pulse" style={{ width: "60%" }}></div>
        </div>
      )}
    </div>
  )
}
