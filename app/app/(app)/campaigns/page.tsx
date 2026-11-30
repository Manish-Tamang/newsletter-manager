"use client"

import type React from "react"
import Link from "next/link"
import { Archive, ArrowUpRight, BarChart3, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useCampaigns, type Campaign } from "@/hooks/use-campaigns"
import {
  EmptyState,
  Figure,
  ListCard,
  ListRow,
  Meta,
  Page,
  PageFooter,
  PageHeader,
  PageSkeleton,
  Section,
  StatGrid,
  StatusChip,
} from "@/components/layout/page"

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
}

function CampaignRow({ campaign }: { campaign: Campaign }) {
  return (
    <ListRow
      title={campaign.title}
      meta={
        <>
          <StatusChip status={campaign.status} />
          {campaign.sentDate ? <span>Sent {formatDate(campaign.sentDate)}</span> : <span>Not sent yet</span>}
          {campaign.subscribers ? <span>{campaign.subscribers.toLocaleString()} recipients</span> : null}
        </>
      }
      trailing={
        campaign.openRate || campaign.clickRate ? (
          <>
            {campaign.openRate ? <Figure value={`${campaign.openRate}%`} label="Opens" /> : null}
            {campaign.clickRate ? <Figure value={`${campaign.clickRate}%`} label="Clicks" /> : null}
          </>
        ) : null
      }
    />
  )
}

function CampaignList({ items, empty }: { items: Campaign[]; empty: React.ReactNode }) {
  if (items.length === 0) return <>{empty}</>
  return (
    <ListCard>
      {items.map((campaign) => (
        <CampaignRow key={campaign.id} campaign={campaign} />
      ))}
    </ListCard>
  )
}

const tabs = [
  { value: "all", label: "All", icon: Mail },
  { value: "sent", label: "Sent", icon: Send },
  { value: "drafts", label: "Drafts", icon: Archive },
  { value: "analytics", label: "Analytics", icon: BarChart3 },
]

export default function CampaignsPage() {
  const { campaigns, loading, error } = useCampaigns()

  if (loading) return <PageSkeleton stats={3} />

  const draftCampaigns = campaigns.filter((c) => c.status === "draft")
  const sentCampaigns = campaigns.filter((c) => c.status === "sent")

  return (
    <Page>
      <PageHeader
        title="Campaigns"
        description="Create, send and track your newsletter campaigns."
        actions={
          <>
            <Button asChild>
              <Link href="/campaigns/new">
                New campaign
                <ArrowUpRight />
              </Link>
            </Button>
            <Meta>{campaigns.length} campaigns this month</Meta>
          </>
        }
      />

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Section label="Performance">
        <StatGrid
          stats={[
            { label: "Average open rate", value: "27.2%", change: "+2.4%", note: "from last month" },
            { label: "Average click rate", value: "3.9%", change: "+0.7%", note: "from last month" },
            { label: "Total revenue", value: "$8,730", change: "+18.2%", note: "from last month" },
          ]}
        />
      </Section>

      <Section label="Campaigns">
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="gap-1.5">
                <tab.icon className="size-3.5" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <CampaignList
              items={campaigns}
              empty={<EmptyState icon={Mail} title="No campaigns" description="Create your first campaign to get started." />}
            />
          </TabsContent>

          <TabsContent value="sent" className="mt-0">
            <CampaignList
              items={sentCampaigns}
              empty={<EmptyState icon={Send} title="No sent campaigns" description="Sent campaigns will show up here." />}
            />
          </TabsContent>

          <TabsContent value="drafts" className="mt-0">
            <CampaignList
              items={draftCampaigns}
              empty={<EmptyState icon={Archive} title="No drafts" description="Every campaign has been sent." />}
            />
          </TabsContent>

          <TabsContent value="analytics" className="mt-0">
            <EmptyState
              icon={BarChart3}
              title="Campaign analytics"
              description="Detailed performance for each campaign."
              action={
                <Button asChild size="sm">
                  <Link href="/analytics">View analytics</Link>
                </Button>
              }
            />
          </TabsContent>
        </Tabs>
      </Section>

      <PageFooter />
    </Page>
  )
}
