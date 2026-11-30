"use client"

import { Mail } from "lucide-react"
import { EmptyState, ListCard, ListRow, StatusChip } from "@/components/layout/page"

interface RecentCampaign {
  id: number
  title: string
  date: string | null
  status: string
  openRate: number | null | undefined
}

export function RecentCampaigns({ campaigns }: { campaigns: RecentCampaign[] }) {
  if (campaigns.length === 0) {
    return <EmptyState icon={Mail} title="No campaigns yet" description="Your latest campaigns will show up here." />
  }

  return (
    <ListCard>
      {campaigns.map((campaign) => (
        <ListRow
          key={campaign.id}
          title={campaign.title}
          meta={<span>{campaign.date ? new Date(campaign.date).toLocaleDateString() : "—"}</span>}
          trailing={
            <>
              {campaign.openRate != null && <span className="text-neutral-500">{campaign.openRate}% opened</span>}
              <StatusChip status={campaign.status} />
            </>
          }
        />
      ))}
    </ListCard>
  )
}
