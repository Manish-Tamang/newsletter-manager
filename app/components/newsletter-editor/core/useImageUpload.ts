"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export const UPLOAD_ENDPOINT = "/api/media/upload"
export const IMAGE_ACCEPT = "image/png,image/jpeg,image/gif,image/svg+xml"
const ACCEPTED = new Set(IMAGE_ACCEPT.split(","))
const MAX_BYTES = 8 * 1024 * 1024

export type ImageUsage = "logo" | "photo" | "illustration" | "icon"

export function imageFileError(file: File): string | null {
  if (!ACCEPTED.has(file.type)) return "Use PNG, JPG, GIF or SVG"
  if (file.size > MAX_BYTES) return "Images must be 8 MB or smaller"
  return null
}

/** Uploads an image to Sanity through the app's API and returns its CDN URL. */
export function useImageUpload(usage: ImageUsage = "photo") {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const previewRef = useRef<string | null>(null)

  const clearPreview = useCallback(() => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    previewRef.current = null
    setPreview(null)
  }, [])

  useEffect(() => clearPreview, [clearPreview])

  const upload = useCallback(
    async (file: File, alt = ""): Promise<string | null> => {
      const problem = imageFileError(file)
      if (problem) {
        setError(problem)
        return null
      }
      setError(null)
      clearPreview()
      previewRef.current = URL.createObjectURL(file)
      setPreview(previewRef.current)
      setUploading(true)
      try {
        const body = new FormData()
        body.append("file", file)
        body.append("alt", alt)
        body.append("usage", usage)
        const response = await fetch(UPLOAD_ENDPOINT, { method: "POST", body })
        const json = (await response.json().catch(() => ({}))) as { url?: string; error?: string }
        if (!response.ok || !json.url) {
          setError(json.error || "Upload failed")
          return null
        }
        return json.url
      } catch {
        setError("Upload failed. Check your connection.")
        return null
      } finally {
        setUploading(false)
        clearPreview()
      }
    },
    [clearPreview, usage]
  )

  return { upload, uploading, preview, error, setError }
}

export function firstImageFile(list: FileList | null | undefined): File | null {
  if (!list) return null
  for (const file of Array.from(list)) {
    if (file.type.startsWith("image/")) return file
  }
  return null
}
