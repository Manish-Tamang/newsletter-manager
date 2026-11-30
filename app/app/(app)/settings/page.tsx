"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type React from "react"
import { AlertCircle } from "lucide-react"
import { ListCard, Meta, Page, PageFooter, PageHeader, Section, StatusChip } from "@/components/layout/page"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("")
  const [fromEmail, setFromEmail] = useState("newsletter@manishtamang.com")
  const [replyToEmail, setReplyToEmail] = useState("support@manishtamang.com")
  const [apiStatus, setApiStatus] = useState<"checking" | "connected" | "error" | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  // Check API status on component mount
  useEffect(() => {
    checkApiStatus()
  }, [])

  const checkApiStatus = async () => {
    setApiStatus("checking")
    try {
      const response = await fetch("/api/email/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: "test@example.com",
          subject: "API Test",
          content: "<p>Testing API connectivity...</p>",
        }),
      })

      if (response.ok) {
        setApiStatus("connected")
      } else {
        setApiStatus("error")
      }
    } catch (error) {
      setApiStatus("error")
    }
  }

  const handleSaveSettings = async () => {
    setIsLoading(true)

    // In a real app, you would save these settings to your database
    // For now, we'll just simulate saving
    await new Promise(resolve => setTimeout(resolve, 1000))

    toast({
      title: "Settings saved",
      description: "Your email settings have been updated successfully.",
    })

    setIsLoading(false)
  }

  const statusLabel: Record<string, string> = {
    checking: "Checking",
    connected: "Connected",
    error: "Error",
  }

  return (
    <Page>
      <PageHeader
        title="Settings"
        description="Email delivery, sender details and workspace preferences."
        actions={
          <>
            <Button onClick={handleSaveSettings} disabled={isLoading}>
              {isLoading ? "Saving…" : "Save settings"}
            </Button>
            <Meta tone={apiStatus === "connected" ? "sky" : "neutral"}>
              {apiStatus === "connected"
                ? "All systems operational"
                : apiStatus === "error"
                  ? "Resend is not connected"
                  : "Checking status…"}
            </Meta>
          </>
        }
      />

      <Section label="API configuration">
        <ListCard>
          <SettingRow
            title="Resend API key"
            description={
              <>
                Get your key from{" "}
                <a href="https://resend.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline">
                  Resend
                </a>
                .
              </>
            }
          >
            <Input
              id="apiKey"
              type="password"
              placeholder="re_123456789…"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-64"
            />
          </SettingRow>
          <SettingRow title="API status" description="Sends a test request to Resend.">
            <StatusChip status={apiStatus ? statusLabel[apiStatus] : "Unknown"} />
            <Button variant="outline" size="sm" onClick={checkApiStatus} disabled={apiStatus === "checking"}>
              {apiStatus === "checking" ? "Checking…" : "Test connection"}
            </Button>
          </SettingRow>
        </ListCard>

        {apiStatus === "error" && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>Couldn’t connect to the Resend API. Check your API key and try again.</AlertDescription>
          </Alert>
        )}
      </Section>

      <Section label="Email configuration">
        <ListCard>
          <SettingRow title="From address" description="Shown as the sender of your newsletters.">
            <Input
              id="fromEmail"
              type="email"
              placeholder="newsletter@example.com"
              value={fromEmail}
              onChange={(e) => setFromEmail(e.target.value)}
              className="w-64"
            />
          </SettingRow>
          <SettingRow title="Reply-to address" description="Where replies are sent.">
            <Input
              id="replyToEmail"
              type="email"
              placeholder="support@example.com"
              value={replyToEmail}
              onChange={(e) => setReplyToEmail(e.target.value)}
              className="w-64"
            />
          </SettingRow>
        </ListCard>
      </Section>

      <Section label="General">
        <ListCard>
          <SettingRow title="Email notifications" description="Get notified about campaign performance.">
            <Switch defaultChecked />
          </SettingRow>
          <SettingRow title="Auto-save drafts" description="Save campaign drafts as you write.">
            <Switch defaultChecked />
          </SettingRow>
          <SettingRow title="Analytics tracking" description="Track email opens and clicks.">
            <Switch defaultChecked />
          </SettingRow>
        </ListCard>
      </Section>

      <Section label="Domain">
        <ListCard>
          <SettingRow
            title="Domain status"
            description={
              <>
                Set up your domain in the{" "}
                <a href="https://resend.com/domains" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline">
                  Resend dashboard
                </a>{" "}
                to improve deliverability.
              </>
            }
          >
            <StatusChip status="Not configured" />
            <Button variant="outline" size="sm">
              Configure domain
            </Button>
          </SettingRow>
        </ListCard>
      </Section>

      <PageFooter />
    </Page>
  )
}

function SettingRow({
  title,
  description,
  children,
}: {
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0 space-y-1">
        <div className="text-body text-black">{title}</div>
        {description && <div className="text-meta text-neutral-500">{description}</div>}
      </div>
      <div className="flex shrink-0 items-center gap-3">{children}</div>
    </div>
  )
}
