"use client"

import { Button } from "@/components/ui/button"
import { Plus, Users, RefreshCw, AlertCircle } from "lucide-react"
import {
  EmptyState,
  Figure,
  ListCard,
  ListRow,
  Page,
  PageFooter,
  PageHeader,
  Section,
  StatGrid,
} from "@/components/layout/page"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useSubscribers } from "@/hooks/use-subscribers"
import { useToast } from "@/hooks/use-toast"

export default function SubscriberListsPage() {
  const { audiences, contacts, isLoading, error, clearError, fetchAudiences } = useSubscribers()
  const { toast } = useToast()

  const getAudienceStats = (audienceId: string) => {
    const audienceContacts = contacts.filter(contact => contact.audienceId === audienceId)
    const activeContacts = audienceContacts.filter(contact => !contact.unsubscribed)
    const unsubscribedContacts = audienceContacts.filter(contact => contact.unsubscribed)
    
    return {
      total: audienceContacts.length,
      active: activeContacts.length,
      unsubscribed: unsubscribedContacts.length,
    }
  }

  const handleRefresh = async () => {
    await fetchAudiences()
    toast({
      title: "Lists refreshed",
    })
  }

  const activeCount = contacts.filter((contact) => !contact.unsubscribed).length

  return (
    <Page>
      <PageHeader
        title="Lists"
        description="Your Resend audiences and who is in each one."
        actions={
          <>
            <Button disabled>
              <Plus />
              New list
            </Button>
            <Button variant="outline" onClick={handleRefresh} disabled={isLoading}>
              <RefreshCw className={isLoading ? "animate-spin" : ""} />
              Refresh
            </Button>
          </>
        }
      />

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <Button variant="link" size="sm" onClick={clearError} className="h-auto p-0">
              Dismiss
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <Section label="Overview">
        <StatGrid
          stats={[
            { label: "Lists", value: audiences.length, note: "Available audiences" },
            { label: "Subscribers", value: contacts.length, note: "Across all lists" },
            { label: "Active", value: activeCount, note: "Ready to receive emails" },
          ]}
        />
      </Section>

      <Section label="All lists">
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-[66px] animate-pulse rounded-xl bg-neutral-100" />
            ))}
          </div>
        ) : audiences.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No lists yet"
            description="Create your first audience in the Resend dashboard."
          />
        ) : (
          <ListCard>
            {audiences.map((audience) => {
              const stats = getAudienceStats(audience.id)
              return (
                <ListRow
                  key={audience.id}
                  title={audience.name}
                  meta={
                    <>
                      <span>
                        Created{" "}
                        {new Date(audience.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="font-mono text-caption text-neutral-400">{audience.id}</span>
                    </>
                  }
                  trailing={
                    <>
                      <Figure value={stats.total} label="Total" />
                      <Figure value={stats.active} label="Active" />
                      <Figure value={stats.unsubscribed} label="Unsubscribed" />
                    </>
                  }
                />
              )
            })}
          </ListCard>
        )}
      </Section>

      <Section label="How lists work">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-black/10 bg-black/[0.06] md:grid-cols-2">
          {[
            ["Creating lists", "Each Resend audience is one subscriber list. Create them in your Resend dashboard."],
            ["Managing contacts", "Add and remove contacts in each list. A contact is either active or unsubscribed."],
            ["Sending campaigns", "Send to one list, or to every active subscriber across all lists."],
            ["Analytics", "Open and click rates are tracked for every list and campaign."],
          ].map(([title, body]) => (
            <div key={title} className="space-y-1 bg-white p-5">
              <h3 className="text-body font-medium text-black">{title}</h3>
              <p className="text-meta text-neutral-500">{body}</p>
            </div>
          ))}
        </div>
        <p className="text-meta text-neutral-500">
          Need a new list? Create it in the{" "}
          <a href="https://resend.com/audiences" target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline">
            Resend dashboard
          </a>
          .
        </p>
      </Section>

      <PageFooter />
    </Page>
  )
}
