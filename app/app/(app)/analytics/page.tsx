"use client"

import type React from "react"

import { Download } from "lucide-react"
import { Area, AreaChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Figure, ListCard, ListRow, Meta, Page, PageFooter, PageHeader, Section, StatGrid } from "@/components/layout/page"

const SKY = "#00a5ef"
const MUTED = "#a1a1a1"

const emailVolumeData = [
  { month: "Jan", sent: 12400, delivered: 11800 },
  { month: "Feb", sent: 13200, delivered: 12600 },
  { month: "Mar", sent: 14100, delivered: 13400 },
  { month: "Apr", sent: 15300, delivered: 14500 },
  { month: "May", sent: 16800, delivered: 15900 },
  { month: "Jun", sent: 18200, delivered: 17100 },
]

const engagementData = [
  { date: "Jan 1", opens: 24.5, clicks: 3.2 },
  { date: "Jan 8", opens: 26.1, clicks: 3.8 },
  { date: "Jan 15", opens: 28.3, clicks: 4.1 },
  { date: "Jan 22", opens: 25.7, clicks: 3.5 },
  { date: "Jan 29", opens: 29.2, clicks: 4.3 },
  { date: "Feb 5", opens: 31.1, clicks: 4.8 },
]

const deliverabilityData = [
  { name: "Delivered", value: 94.2, color: SKY },
  { name: "Bounced", value: 3.8, color: "#525252" },
  { name: "Spam", value: 1.5, color: MUTED },
  { name: "Rejected", value: 0.5, color: "#d4d4d4" },
]

const topCampaigns = [
  { name: "Weekly Newsletter #47", opens: "26.4%", clicks: "3.2%", revenue: "$1,240" },
  { name: "Product Launch Announcement", opens: "31.2%", clicks: "4.8%", revenue: "$2,180" },
  { name: "Holiday Special Offer", opens: "28.7%", clicks: "5.3%", revenue: "$3,420" },
  { name: "Welcome Series - Part 3", opens: "35.1%", clicks: "6.2%", revenue: "$890" },
]

const axis = { axisLine: false, tickLine: false, tickMargin: 8, fontSize: 12 } as const

function ChartCard({ children, className = "h-72" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-black/10 p-5 ${className}`}>{children}</div>
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="-mt-2 text-meta text-neutral-500">{children}</p>
}

export default function AnalyticsPage() {
  return (
    <Page>
      <PageHeader
        title="Analytics"
        description="Campaign performance, engagement and deliverability in one place."
        actions={
          <>
            <Button>
              <Download />
              Export report
            </Button>
            <Meta>Updated 2 minutes ago</Meta>
          </>
        }
      />

      <Section label="Key metrics">
        <StatGrid
          stats={[
            { label: "Emails sent", value: "89,247", change: "+12.3%", note: "from last month" },
            { label: "Delivery rate", value: "94.2%", change: "+0.8%", note: "from last month" },
            { label: "Open rate", value: "28.4%", change: "+2.1%", note: "from last month" },
            { label: "Click rate", value: "4.2%", change: "-0.3%", note: "from last month" },
          ]}
        />
      </Section>

      <Section
        label="Email volume"
        aside={
          <Select defaultValue="6m">
            <SelectTrigger className="h-8 w-32 text-meta">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 month</SelectItem>
              <SelectItem value="3m">3 months</SelectItem>
              <SelectItem value="6m">6 months</SelectItem>
              <SelectItem value="1y">1 year</SelectItem>
            </SelectContent>
          </Select>
        }
      >
        <Caption>Monthly sending and delivery.</Caption>
        <ChartCard>
          <ChartContainer
            config={{ sent: { label: "Sent", color: SKY }, delivered: { label: "Delivered", color: MUTED } }}
            className="h-full w-full"
          >
            <AreaChart data={emailVolumeData} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} stroke="rgb(10 10 10 / 0.06)" />
              <XAxis dataKey="month" {...axis} />
              <YAxis width={44} {...axis} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="sent" stroke={SKY} fill={SKY} fillOpacity={0.12} strokeWidth={2} />
              <Area type="monotone" dataKey="delivered" stroke={MUTED} fill={MUTED} fillOpacity={0.06} strokeWidth={2} />
            </AreaChart>
          </ChartContainer>
        </ChartCard>
      </Section>

      <Section label="Engagement">
        <Caption>Open and click rates over time.</Caption>
        <ChartCard>
          <ChartContainer
            config={{ opens: { label: "Open rate", color: SKY }, clicks: { label: "Click rate", color: MUTED } }}
            className="h-full w-full"
          >
            <LineChart data={engagementData} margin={{ left: 0, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} stroke="rgb(10 10 10 / 0.06)" />
              <XAxis dataKey="date" {...axis} />
              <YAxis width={44} {...axis} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="opens" stroke={SKY} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="clicks" stroke={MUTED} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ChartContainer>
        </ChartCard>
      </Section>

      <Section label="Deliverability">
        <Caption>Where your emails ended up.</Caption>
        <ChartCard className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <ChartContainer config={{}} className="mx-auto aspect-square h-56">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie data={deliverabilityData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={2} strokeWidth={0}>
                {deliverabilityData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>

          <div className="divide-y divide-black/[0.06]">
            {deliverabilityData.map((item) => (
              <div key={item.name} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2.5 text-body text-black">
                  <span className="size-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </div>
                <div className="text-body font-medium tabular-nums text-black">{item.value}%</div>
              </div>
            ))}
          </div>
        </ChartCard>
      </Section>

      <Section label="Top campaigns">
        <Caption>Best performers from the last 30 days.</Caption>
        <ListCard>
          {topCampaigns.map((campaign, index) => (
            <ListRow
              key={campaign.name}
              title={
                <span className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-caption font-medium text-neutral-600">
                    {index + 1}
                  </span>
                  {campaign.name}
                </span>
              }
              trailing={
                <>
                  <Figure value={campaign.opens} label="Opens" />
                  <Figure value={campaign.clicks} label="Clicks" />
                  <Figure value={campaign.revenue} label="Revenue" />
                </>
              }
            />
          ))}
        </ListCard>
      </Section>

      <PageFooter />
    </Page>
  )
}
