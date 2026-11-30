"use client"

import { useRef, useState } from "react"
import { ImageIcon, Loader2, Upload } from "lucide-react"
import { IMAGE_ACCEPT, firstImageFile, useImageUpload, type ImageUsage } from "../core/useImageUpload"

export function UploadPlaceholder({
  title,
  description,
  usage,
  isSelected,
  onSrc,
}: {
  title: string
  description: string
  usage: ImageUsage
  isSelected: boolean
  onSrc: (src: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const { upload, uploading, preview, error } = useImageUpload(usage)

  const handleFile = async (file: File | null) => {
    if (!file) return
    const url = await upload(file)
    if (url) onSrc(url)
  }

  return (
    <div
      className={`nl-image-placeholder ${isSelected ? "nl-is-selected" : ""} ${dragging ? "nl-is-dragging" : ""}`}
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
    >
      {preview ? (
        <div className="nl-image-placeholder-preview">
          <img src={preview} alt="" draggable={false} />
          <span className="nl-upload-busy">
            <Loader2 size={14} className="nl-spin" />
            Uploading
          </span>
        </div>
      ) : (
        <>
          <div className="nl-image-placeholder-icon">
            <ImageIcon size={18} />
          </div>
          <div className="nl-image-placeholder-copy">
            <strong>{title}</strong>
            <span>{description}</span>
          </div>
        </>
      )}

      <div className="nl-image-placeholder-actions" onMouseDown={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="nl-image-placeholder-upload"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? <Loader2 size={13} className="nl-spin" /> : <Upload size={13} />}
          {uploading ? "Uploading" : "Upload image"}
        </button>
      </div>
      {error ? <span className="nl-field-hint nl-field-error">{error}</span> : null}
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
    </div>
  )
}
