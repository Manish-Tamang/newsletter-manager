import { NextResponse } from "next/server"
import { uploadMedia } from "@/lib/sanity/media"

export const runtime = "nodejs"

const ACCEPTED = new Set(["image/png", "image/jpeg", "image/gif", "image/svg+xml"])
const MAX_BYTES = 8 * 1024 * 1024
const USAGES = new Set(["logo", "photo", "illustration", "icon"])

export async function POST(request: Request) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ error: "Send the image as multipart form data." }, { status: 400 })
  }

  const file = form.get("file")
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image was attached." }, { status: 400 })
  }
  if (!ACCEPTED.has(file.type)) {
    return NextResponse.json({ error: "Use PNG, JPG, GIF or SVG. Email apps can't show WebP or AVIF." }, { status: 415 })
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Images must be 8 MB or smaller." }, { status: 413 })
  }

  const alt = String(form.get("alt") ?? "")
  const usageValue = String(form.get("usage") ?? "")
  const usage = USAGES.has(usageValue) ? (usageValue as "logo" | "photo" | "illustration" | "icon") : undefined

  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    const result = await uploadMedia({
      file: buffer,
      filename: file.name || "image",
      title: file.name?.replace(/\.[a-z0-9]+$/i, "") || "Image",
      alt,
      usage,
    })
    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed."
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
