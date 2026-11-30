"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, FileText } from "lucide-react"
import { EmptyState, Meta, Page, PageFooter, PageHeader, PageSkeleton, Section } from "@/components/layout/page"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTemplates, Template } from "@/hooks/use-templates"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function TemplatesPage() {
  const router = useRouter()
  const { templates, loading, deleteTemplate, error } = useTemplates()
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || template.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleEdit = (template: Template) => {
    router.push(`/templates/${template.id}/edit`)
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await deleteTemplate(id)
    } catch (err) {
    } finally {
      setDeletingId(null)
    }
  }

  const handleUseTemplate = (template: Template) => {
    router.push(`/campaigns/new?template=${template.id}`)
  }

  const categories = ["All", ...Array.from(new Set(templates.map(t => t.category))).sort()]

  if (loading) return <PageSkeleton stats={2} rows={3} />

  return (
    <Page>
      <PageHeader
        title="Templates"
        description="Reusable email designs. Start from one when you write a campaign."
        actions={
          <>
            <Button asChild>
              <Link href="/templates/new">
                New template
                <ArrowUpRight />
              </Link>
            </Button>
            <Meta>{templates.length} templates available</Meta>
          </>
        }
      />

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Section
        label="All templates"
        aside={
          categories.length > 1 && (
            <div className="inline-flex h-8 items-center rounded-lg bg-neutral-100 p-0.5">
              {categories.map((category) => {
                const active = (category === "All" && categoryFilter === "all") || category === categoryFilter
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category === "All" ? "all" : category)}
                    className={`h-7 rounded-md px-3 text-meta font-medium transition-all ${
                      active ? "bg-white text-black shadow-pill" : "text-neutral-500 hover:text-black"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          )
        }
      >
        {templates.length === 0 && (
          <EmptyState
            icon={FileText}
            title="No templates yet"
            description="Design one once and reuse it for every campaign."
            action={
              <Button asChild size="sm">
                <Link href="/templates/new">
                  Create your first template
                  <ArrowUpRight />
                </Link>
              </Button>
            }
          />
        )}

        {templates.length > 0 && filteredTemplates.length === 0 && (
          <EmptyState
            title="No templates found"
            action={
              <div className="flex justify-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setSearchTerm("")}>
                  Clear search
                </Button>
                <Button variant="outline" size="sm" onClick={() => setCategoryFilter("all")}>
                  Clear filters
                </Button>
              </div>
            }
          />
        )}

        {filteredTemplates.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredTemplates.map((template) => (
              <div key={template.id} className="overflow-hidden rounded-xl border border-black/10">
                <div className="aspect-[4/3] overflow-hidden border-b border-black/[0.06] bg-neutral-50">
                  {template.previewImage ? (
                    <img src={template.previewImage} alt={template.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-meta text-neutral-400">
                      No preview
                    </div>
                  )}
                </div>

                <div className="space-y-3 p-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="truncate text-body font-medium text-black">{template.name}</h3>
                      <span className="shrink-0 rounded-md bg-neutral-100 px-2 py-0.5 text-caption font-medium leading-4 text-neutral-700">
                        {template.category}
                      </span>
                    </div>
                    {template.description && (
                      <p className="line-clamp-2 text-meta text-neutral-500">{template.description}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-caption text-neutral-400">
                    <span>
                      Modified{" "}
                      {new Date(template.updatedAt || template.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span>Used {template.usage || 0} times</span>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(template)}>
                      Edit
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => handleUseTemplate(template)}>
                      Use template
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <PageFooter />
    </Page>
  )
}
