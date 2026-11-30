"use client"

import { useState } from "react"
import { ImageIcon } from "lucide-react"
import { UploadPlaceholder } from "./UploadPlaceholder"
import type { BlockComponentProps, ImageData } from "../core/types"

const WIDTHS: Record<ImageData["width"], string> = { full: "100%", medium: "72%", small: "42%" }

export function ImageBlock({ block, onUpdate, isSelected }: BlockComponentProps<ImageData>) {
  const data = block.data
  const [failed, setFailed] = useState(false)

  if (!data.src) {
    return (
      <UploadPlaceholder
        title="Add an image"
        description="Upload or drop a PNG, JPG, GIF or SVG. It is stored in Sanity."
        usage="photo"
        isSelected={isSelected}
        onSrc={(src) => {
          setFailed(false)
          onUpdate({ src })
        }}
      />
    )
  }

  const justify = data.alignment === "center" ? "center" : data.alignment === "right" ? "flex-end" : "flex-start"

  return (
    <div className="nl-image-block" style={{ display: "flex", justifyContent: justify }}>
      {failed ? (
        <div className="nl-image-broken" style={{ width: WIDTHS[data.width] }}>
          <ImageIcon size={16} />
          <span>Image could not be loaded</span>
        </div>
      ) : (
        <img
          src={data.src}
          alt={data.alt}
          style={{ width: WIDTHS[data.width] || "100%", borderRadius: data.radius ?? 0 }}
          onError={() => setFailed(true)}
          onLoad={() => setFailed(false)}
          draggable={false}
        />
      )}
    </div>
  )
}
