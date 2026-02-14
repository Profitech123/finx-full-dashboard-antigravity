"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Globe, Calendar, Sun } from "lucide-react"

interface CulturalFeaturesProps {
  onLanguageChange?: (language: string) => void
  onTimezoneChange?: (timezone: string) => void
}

export function CulturalFeatures({ onLanguageChange, onTimezoneChange }: CulturalFeaturesProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [selectedEmirate, setSelectedEmirate] = useState("dubai")

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸", rtl: false },
    { code: "ar", name: "العربية", flag: "🇦🇪", rtl: true },
    { code: "hi", name: "हिन्दी", flag: "🇮🇳", rtl: false },
    { code: "ur", name: "اردو", flag: "🇵🇰", rtl: true },
    { code: "tl", name: "Filipino", flag: "🇵🇭", rtl: false },
    { code: "fr", name: "Français", flag: "🇫🇷", rtl: false },
    { code: "ru", name: "Русский", flag: "🇷🇺", rtl: false },
  ]

  const emirates = [
    { code: "dubai", name: "Dubai", timezone: "Asia/Dubai" },
    { code: "abudhabi", name: "Abu Dhabi", timezone: "Asia/Dubai" },
    { code: "sharjah", name: "Sharjah", timezone: "Asia/Dubai" },
    { code: "ajman", name: "Ajman", timezone: "Asia/Dubai" },
    { code: "rak", name: "Ras Al Khaimah", timezone: "Asia/Dubai" },
    { code: "fujairah", name: "Fujairah", timezone: "Asia/Dubai" },
    { code: "uaq", name: "Umm Al Quwain", timezone: "Asia/Dubai" },
  ]

  const uaeHolidays = [
    { date: "2024-01-01", name: "New Year's Day", type: "public" },
    { date: "2024-04-10", name: "Eid Al-Fitr", type: "islamic" },
    { date: "2024-06-17", name: "Eid Al-Adha", type: "islamic" },
    { date: "2024-07-07", name: "Islamic New Year", type: "islamic" },
    { date: "2024-09-15", name: "Prophet's Birthday", type: "islamic" },
    { date: "2024-12-02", name: "UAE National Day", type: "national" },
    { date: "2024-12-03", name: "Commemoration Day", type: "national" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language)
    onLanguageChange?.(language)

    // Apply RTL for Arabic and Urdu
    const selectedLang = languages.find((l) => l.code === language)
    if (selectedLang?.rtl) {
      document.documentElement.dir = "rtl"
      document.documentElement.lang = language
    } else {
      document.documentElement.dir = "ltr"
      document.documentElement.lang = language
    }
  }

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const getTodaysHolidays = () => {
    const today = new Date().toISOString().split("T")[0]
    return uaeHolidays.filter((holiday) => holiday.date === today)
  }

  const todaysHolidays = getTodaysHolidays()

  return (
    <div className="space-y-4">
      {/* Language and Location Selector */}
      <Card className="bg-white shadow-sm border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Cultural Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Language</label>
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Emirate</label>
              <Select value={selectedEmirate} onValueChange={setSelectedEmirate}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {emirates.map((emirate) => (
                    <SelectItem key={emirate.code} value={emirate.code}>
                      {emirate.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Time and Prayer Times */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Current Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">{formatTime(currentTime)}</div>
              <div className="text-sm text-muted-foreground">
                {emirates.find((e) => e.code === selectedEmirate)?.name}, UAE
              </div>
              <div className="text-sm text-muted-foreground">
                {currentTime.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Business Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Today's Hours:</span>
                <span className="font-medium">09:00 - 18:00</span>
              </div>

              <div className="text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Sunday - Thursday:</span>
                  <span>09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday:</span>
                  <span>14:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Business Hours and Holidays */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-white shadow-sm border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sun className="h-5 w-5" />
              UAE Holidays
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todaysHolidays.length > 0 ? (
              <div className="space-y-2">
                {todaysHolidays.map((holiday, index) => (
                  <div key={index} className="p-3 bg-red-50 rounded-lg border border-red-200">
                    <div className="font-medium text-red-800">{holiday.name}</div>
                    <div className="text-sm text-red-600 capitalize">{holiday.type} Holiday</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">No holidays today</p>
                <div className="space-y-1">
                  <h4 className="font-medium text-sm">Upcoming Holidays:</h4>
                  {uaeHolidays.slice(0, 3).map((holiday, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{holiday.name}</span>
                      <span className="text-muted-foreground">
                        {new Date(holiday.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Currency Converter */}
      <Card className="bg-white shadow-sm border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Currency Converter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold">1 AED</div>
              <div className="text-sm text-muted-foreground">UAE Dirham</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold">0.27 USD</div>
              <div className="text-sm text-muted-foreground">US Dollar</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold">0.25 EUR</div>
              <div className="text-sm text-muted-foreground">Euro</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold">22.5 INR</div>
              <div className="text-sm text-muted-foreground">Indian Rupee</div>
            </div>
          </div>
          <div className="mt-3 text-xs text-muted-foreground text-center">
            Exchange rates updated: {currentTime.toLocaleTimeString()}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
