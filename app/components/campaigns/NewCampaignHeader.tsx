"use client"

import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Meta, PageHeader } from "@/components/layout/page"

interface Props {
  disabled: boolean
  recipientsReady: number
  onSend: () => void
}

export function NewCampaignHeader({ disabled, recipientsReady, onSend }: Props) {
  return (
    <div className="space-y-4">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-1.5 text-meta text-neutral-500 transition-colors hover:text-black"
      >
        <ArrowLeft className="size-3.5" />
        Campaigns
      </Link>
      <PageHeader
        title="New campaign"
        description="Write your email, choose its settings and send it to your subscribers."
        actions={
          <>
            <Button onClick={onSend} disabled={disabled}>
              Send campaign
              <ArrowUpRight />
            </Button>
            <Meta>{recipientsReady} recipients ready</Meta>
          </>
        }
      />
    </div>
  )
}
