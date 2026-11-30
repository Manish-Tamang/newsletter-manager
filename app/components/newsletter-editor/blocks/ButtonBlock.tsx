"use client"

import type { CSSProperties } from "react"
import { TYPE } from "../core/typography"
import { buttonLook } from "../core/button"
import type { BlockComponentProps, ButtonData } from "../core/types"
import { useEditable } from "./useEditable"

export function ButtonBlock({ block, onUpdate }: BlockComponentProps<ButtonData>) {
  const { label, alignment } = block.data
  const look = buttonLook(block.data)
  const editable = useEditable<HTMLSpanElement>({
    value: label,
    mode: "singleline",
    onChange: (next) => onUpdate({ label: next }, { typing: true }),
  })

  const style: CSSProperties = {
    display: look.fullWidth ? "block" : "inline-block",
    textAlign: "center",
    padding: look.padding,
    backgroundColor: look.background,
    color: look.textColor,
    border: look.border,
    borderRadius: look.radius,
    fontSize: look.fontSize,
    fontWeight: TYPE.button.weight,
    lineHeight: TYPE.button.line,
    letterSpacing: TYPE.button.tracking,
    minWidth: 24,
  }

  return (
    <div className="nl-button-preview" style={{ textAlign: alignment }}>
      <span ref={editable.ref} {...editable.props} className="nl-button" style={style} data-placeholder="Button" />
    </div>
  )
}
