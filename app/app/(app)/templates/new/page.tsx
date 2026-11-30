"use client"

import { useRouter } from "next/navigation"
import { TemplateEditor } from "@/components/templates/template-editor"
import { useTemplates } from "@/hooks/use-templates"

export default function NewTemplatePage() {
  const router = useRouter()
  const { createTemplate, loading } = useTemplates()

  const handleSave = async (templateData: any) => {
    try {
      await createTemplate(templateData)
      router.push("/templates")
    } catch (error) {
    }
  }

  const handleCancel = () => {
    router.push("/templates")
  }

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-6 pb-12 pt-8">
      <div className="space-y-4">
        <h1 className="text-display font-medium text-black">Create New Template</h1>
        <p className="max-w-2xl text-body text-neutral-500">
          Design a beautiful, responsive email template that you can reuse across your campaigns.
        </p>
      </div>
      
      <TemplateEditor
        onSave={handleSave}
        onCancel={handleCancel}
        loading={loading}
      />
    </div>
  )
} 