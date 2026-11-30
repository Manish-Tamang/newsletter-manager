"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Page, PageHeader, Section } from "@/components/layout/page"
import { Input } from "@/components/ui/input"
import { Search, MoreHorizontal, Upload, ImageIcon } from "lucide-react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function MediaPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const mediaFiles = [
    {
      id: 1,
      name: "newsletter-header.png",
      type: "image",
      size: "245 KB",
      uploadDate: "2024-01-15T10:00:00Z",
      url: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      name: "product-screenshot.jpg",
      type: "image",
      size: "1.2 MB",
      uploadDate: "2024-01-12T14:30:00Z",
      url: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      name: "company-logo.svg",
      type: "image",
      size: "12 KB",
      uploadDate: "2024-01-10T09:15:00Z",
      url: "/placeholder.svg?height=200&width=300",
    },
  ]

  const filteredMedia = mediaFiles.filter((file) => file.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <Page>
      <PageHeader
        title="Media"
        description="Images and files for your campaigns."
        actions={
          <Button asChild>
            <Link href="/media/upload">
              <Upload />
              Upload media
            </Link>
          </Button>
        }
      />

      <Section
        label="All media"
        aside={
          <label className="relative w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder="Search media"
              className="h-8 pl-8 text-meta "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMedia.map((file) => (
            <div key={file.id} className="overflow-hidden rounded-xl border border-black/10">
              <div className="aspect-video overflow-hidden border-b border-black/[0.06] bg-neutral-50">
                <img src={file.url || "/placeholder.svg"} alt={file.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0 space-y-1">
                  <div className="truncate text-body text-black">{file.name}</div>
                  <div className="text-meta text-neutral-500">
                    {file.size} · {new Date(file.uploadDate).toLocaleDateString()}
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="size-8 shrink-0" aria-label="More actions">
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <ImageIcon className="mr-2 size-4" />
                      Insert
                    </DropdownMenuItem>
                    <DropdownMenuItem>Copy URL</DropdownMenuItem>
                    <DropdownMenuItem>Download</DropdownMenuItem>
                    <DropdownMenuItem>Rename</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  )
}
