"use client"

import { useState } from "react"
import { ImageIcon } from "lucide-react"
import { UploadPlaceholder } from "./UploadPlaceholder"
import type { BlockComponentProps, LogoData } from "../core/types"

export function LogoBlock({ block, onUpdate, isSelected }: BlockComponentProps<LogoData>) {
  const data = block.data
  const [failed, setFailed] = useState(false)

  if (!data.src) {
    return (
      <div className={`nl-logo-block nl-align-${data.alignment}`}>
        <UploadPlaceholder
          title="Add a logo"
          description="Upload or drop an SVG, PNG or JPG. It is stored in Sanity."
          usage="logo"
          isSelected={isSelected}
          onSrc={(src) => {
            setFailed(false)
            onUpdate({ src })
          }}
        />
      </div>
    )
  }

  return (
    <div className={`nl-logo-block nl-align-${data.alignment}`}>
      {failed ? (
        <div className="nl-image-broken" style={{ width: data.width || 120 }}>
          <ImageIcon size={16} />
          <span>Logo could not be loaded</span>
        </div>
      ) : (
        <img
          src={data.src}
          alt={data.alt || "Logo"}
          style={{ width: data.width || 120 }}
          onError={() => setFailed(true)}
          onLoad={() => setFailed(false)}
          draggable={false}
        />
      )}
      {data.showRule ? <div className="nl-logo-rule" style={{ backgroundColor: data.ruleColor }} /> : null}
    </div>
  )
}
