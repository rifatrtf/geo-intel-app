"use client"

import { ThemeProvider } from "@/components/geo-intelligence/ThemeContext"
import GeoHome from "@/components/geo-intelligence/GeoHome"

export default function GeoIntelligence() {
  return (
    <ThemeProvider defaultTheme="dark" switchable={true}>
      <div className="h-full w-full overflow-auto">
        <GeoHome />
      </div>
    </ThemeProvider>
  )
}
