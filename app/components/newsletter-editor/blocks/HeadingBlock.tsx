"use client"

import type { BlockComponentProps, HeadingData } from "../core/types"
import { useEditable } from "./useEditable"
import { resolveTextStyle } from "../core/typography"

export function HeadingBlock({ block, onUpdate }: BlockComponentProps<HeadingData>) {
  const data = block.data
  const look = resolveTextStyle("heading", data)
  const editable = useEditable({
    value: data.content,
    onChange: (content) => onUpdate({ content }, { typing: true }),
  })

  return (
    <div
      ref={editable.ref}
      {...editable.props}
      className={`nl-heading nl-heading-${data.level}`}
      style={{
        textAlign: data.alignment,
        color: data.color || undefined,
        lineHeight: look.lineHeight,
        letterSpacing: look.letterSpacing,
        fontWeight: look.fontWeight,
        ["--nl-para-gap" as string]: `${look.paragraphGap}px`,
      }}
      data-placeholder="Type a heading"
    />
  )
}
