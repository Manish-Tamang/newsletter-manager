"use client"

import { useRef, useState } from "react"
import { ImagePlus, Loader2, Trash2, Upload } from "lucide-react"
import { Field } from "./Section"
import { IMAGE_ACCEPT, firstImageFile, useImageUpload, type ImageUsage } from "../../core/useImageUpload"

export function ImageUploadField({
  label = "Image",
  value,
  onChange,
  usage = "photo",
  alt = "",
  fit = "cover",
}: {
  label?: string
  value: string
  onChange: (url: string) => void
  usage?: ImageUsage
  alt?: string
  fit?: "cover" | "contain"
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const { upload, uploading, preview, error } = useImageUpload(usage)
  const shown = preview || value

  const handleFile = async (file: File | null) => {
    if (!file) return
    const url = await upload(file, alt)
    if (url) onChange(url)
  }

  return (
    <Field label={label} stacked>
      <div
        className={`nl-upload ${dragging ? "nl-is-dragging" : ""} ${shown ? "nl-has-image" : ""}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          void handleFile(firstImageFile(event.dataTransfer.files))
        }}
        onClick={() => !shown && inputRef.current?.click()}
        role={shown ? undefined : "button"}
        tabIndex={shown ? undefined : 0}
      >
        {shown ? (
          <img src={shown} alt={alt} style={{ objectFit: fit }} draggable={false} />
        ) : (
          <span className="nl-upload-empty">
            <ImagePlus size={16} />
            <span>Drop an image or click to upload</span>
          </span>
        )}
        {uploading ? (
          <span className="nl-upload-busy">
            <Loader2 size={14} className="nl-spin" />
            Uploading
          </span>
        ) : null}
      </div>
      <div className="nl-upload-actions">
        <button type="button" className="nl-upload-btn" onClick={() => inputRef.current?.click()} disabled={uploading}>
          <Upload size={12} />
          {value ? "Replace" : "Upload"}
        </button>
        {value ? (
          <button type="button" className="nl-upload-btn nl-upload-remove" onClick={() => onChange("")} disabled={uploading}>
            <Trash2 size={12} />
            Remove
          </button>
        ) : null}
      </div>
      {error ? <p className="nl-field-hint nl-field-error">{error}</p> : null}
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_ACCEPT}
        hidden
        onChange={(event) => {
          void handleFile(firstImageFile(event.target.files))
          event.target.value = ""
        }}
      />
    </Field>
  )
}
