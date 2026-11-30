import type { ButtonCorners, ButtonData, ButtonSize } from "./types"
import { TYPE } from "./typography"

export const BUTTON_CORNERS: Record<ButtonCorners, number> = {
  none: 0,
  small: 4,
  medium: 8,
  large: 12,
  full: 999,
}

const SIZES: Record<ButtonSize, { padY: number; padX: number; font: number }> = {
  small: { padY: 8, padX: 14, font: 13 },
  medium: { padY: 10, padX: 18, font: TYPE.button.size },
  large: { padY: 13, padX: 24, font: 15 },
}

export interface ButtonLook {
  radius: number
  padding: string
  fontSize: number
  fullWidth: boolean
  background: string
  textColor: string
  border: string
}

/** One source of truth for how a button looks, used by the canvas and the HTML export. */
export function buttonLook(data: ButtonData): ButtonLook {
  const size = SIZES[data.size ?? "medium"] ?? SIZES.medium
  const filled = data.variant === "filled"
  return {
    radius: BUTTON_CORNERS[data.borderRadius] ?? BUTTON_CORNERS.full,
    padding: `${size.padY}px ${size.padX}px`,
    fontSize: size.font,
    fullWidth: data.width === "full",
    background: filled ? data.color : "transparent",
    textColor: filled ? "#ffffff" : data.color,
    border: `1px solid ${data.color}`,
  }
}
