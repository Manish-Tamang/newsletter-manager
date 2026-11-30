"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, AlertCircle, RefreshCw } from "lucide-react"
import {
  EmptyState,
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
import { useSubscribers } from "@/hooks/use-subscribers"
import { AddSubscriberDialog } from "@/components/subscribers/add-subscriber-dialog"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import React from "react"

export default function SubscribersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const { contacts, audiences, isLoading, error, addContact, deleteContact, clearError, fetchContacts } = useSubscribers()

  const ITEMS_PER_PAGE = 10

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Reset to first page when search term changes
  React.useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  const totalPages = Math.ceil(filteredContacts.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const paginatedContacts = filteredContacts.slice(startIndex, endIndex)

  const handleAddSubscriber = async (subscriber: { firstName: string; lastName: string; email: string }) => {
    return await addContact(subscriber.email, subscriber.firstName, subscriber.lastName)
  }

  const handleDeleteContact = async (contactId: string) => {
    return await deleteContact(contactId)
  }

  const activeContacts = contacts.filter(contact => !contact.unsubscribed)
  const unsubscribedContacts = contacts.filter(contact => contact.unsubscribed)

  const renderPaginationItems = () => {
    const items = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              href="#"
              isActive={currentPage === i}
              onClick={(e) => {
                e.preventDefault()
                setCurrentPage(i)
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        )
      }
    } else {
      // Show first page, last page, current page, and pages around current
      const startPage = Math.max(1, currentPage - 1)
      const endPage = Math.min(totalPages, currentPage + 1)

      // First page
      if (startPage > 1) {
        items.push(
          <PaginationItem key={1}>
            <PaginationLink
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setCurrentPage(1)
              }}
            >
              1
            </PaginationLink>
          </PaginationItem>
        )
        if (startPage > 2) {
          items.push(
            <PaginationItem key="ellipsis1">
              <PaginationEllipsis />
            </PaginationItem>
          )
        }
      }

      // Pages around current
      for (let i = startPage; i <= endPage; i++) {
        if (i === 1 || i === totalPages) continue // Skip if already added
        items.push(
          <PaginationItem key={i}>
            <PaginationLink
              href="#"
              isActive={currentPage === i}
              onClick={(e) => {
                e.preventDefault()
                setCurrentPage(i)
              }}
            >
              {i}
            </PaginationLink>
          </PaginationItem>
        )
      }

      // Last page
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          items.push(
            <PaginationItem key="ellipsis2">
              <PaginationEllipsis />
            </PaginationItem>
          )
        }
        items.push(
          <PaginationItem key={totalPages}>
            <PaginationLink
              href="#"
              onClick={(e) => {
                e.preventDefault()
                setCurrentPage(totalPages)
              }}
            >
              {totalPages}
            </PaginationLink>
          </PaginationItem>
        )
      }
    }

    return items
  }

  if (isLoading) return <PageSkeleton stats={4} rows={5} />

  const pct = (n: number) => (contacts.length > 0 ? `${((n / contacts.length) * 100).toFixed(1)}% of total` : "0% of total")

  return (
    <Page>
      <PageHeader
        title="Subscribers"
        description="Manage your subscribers, track engagement and organise your audience into lists."
        actions={
          <>
            <AddSubscriberDialog
              isOpen={isAddDialogOpen}
              onOpenChange={setIsAddDialogOpen}
              onAddSubscriber={handleAddSubscriber}
              isLoading={isLoading}
            />
            <Button variant="outline" onClick={fetchContacts} disabled={isLoading}>
              <RefreshCw className={isLoading ? "animate-spin" : ""} />
              Refresh
            </Button>
            <Meta>{contacts.length} total subscribers</Meta>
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
            { label: "Total subscribers", value: contacts.length, change: `+${contacts.length > 0 ? "12" : "0"}`, note: "this week" },
            { label: "Active", value: activeContacts.length, note: pct(activeContacts.length) },
            { label: "Unsubscribed", value: unsubscribedContacts.length, note: pct(unsubscribedContacts.length) },
            { label: "Audiences", value: audiences.length, note: "Available lists" },
          ]}
        />
      </Section>

      <Section
        label="All subscribers"
        aside={
          <label className="relative w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder="Search subscribers"
              className="h-8 pl-8 text-meta "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        }
      >
        {filteredContacts.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No subscribers found"
            description={searchTerm ? "Try a different search." : "Add your first subscriber to get started."}
          />
        ) : (
          <>
            <ListCard>
              {paginatedContacts.map((contact) => {
                const name =
                  contact.firstName && contact.lastName ? `${contact.firstName} ${contact.lastName}` : contact.email
                return (
                  <ListRow
                    key={contact.id}
                    title={name}
                    meta={
                      <>
                        {name !== contact.email && <span>{contact.email}</span>}
                        {contact.createdAt && (
                          <span>
                            Joined{" "}
                            {new Date(contact.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        )}
                      </>
                    }
                    trailing={<StatusChip status={contact.unsubscribed ? "Unsubscribed" : "Active"} />}
                  />
                )
              })}
            </ListCard>

            {filteredContacts.length > ITEMS_PER_PAGE && (
              <div className="flex items-center justify-between pt-2">
                <div className="text-meta text-neutral-500">
                  Showing {startIndex + 1}–{Math.min(endIndex, filteredContacts.length)} of {filteredContacts.length}
                </div>
                <Pagination className="mx-0 w-auto justify-end">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          if (currentPage > 1) setCurrentPage(currentPage - 1)
                        }}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>
                    {renderPaginationItems()}
                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          if (currentPage < totalPages) setCurrentPage(currentPage + 1)
                        }}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </>
        )}
      </Section>

      <PageFooter />
    </Page>
  )
}
