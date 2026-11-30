"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDashboardMetrics } from "@/hooks/use-dashboard-metrics"
import { RecentCampaigns } from "@/components/dashboard/RecentCampaigns"
import { Meta, Page, PageFooter, PageHeader, Section, StatGrid } from "@/components/layout/page"

export default function DashboardPage() {
  const { totalSubscribers, campaignsSent, recentCampaigns } = useDashboardMetrics()

  return (
    <Page>
      <PageHeader
        title="Dashboard"
        description="Your recent activity and how your newsletters are performing."
        actions={
          <>
            <Button asChild>
              <Link href="/campaigns/new">
                Create campaign
                <ArrowUpRight />
              </Link>
            </Button>
            <Meta>All systems operational</Meta>
          </>
        }
      />

      <Section label="Overview">
        <StatGrid
          stats={[
            { label: "Total subscribers", value: totalSubscribers.toLocaleString(), change: "+12%", note: "this month" },
            { label: "Campaigns sent", value: campaignsSent, change: "+3", note: "this month" },
            { label: "Average open rate", value: "24.8%", change: "+2.1%", note: "this month" },
            { label: "Click rate", value: "3.2%", change: "+0.5%", note: "this month" },
          ]}
        />
      </Section>

      <Section label="Recent campaigns">
        <RecentCampaigns campaigns={recentCampaigns} />
      </Section>

      <PageFooter />
    </Page>
  )
}
