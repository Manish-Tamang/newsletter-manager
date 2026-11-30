"use client"

import type { ComponentType, CSSProperties } from "react"
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaGlobe } from "react-icons/fa6"
import type { BlockComponentProps, SocialLink, SocialsData } from "../core/types"

export const PLATFORM_ICONS: Record<SocialLink["platform"], ComponentType<{ size?: number; style?: CSSProperties }>> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  website: FaGlobe,
}

export const PLATFORM_LABELS: Record<SocialLink["platform"], string> = {
  facebook: "Facebook",
  twitter: "X / Twitter",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  website: "Website",
}

export function SocialsBlock({ block }: BlockComponentProps<SocialsData>) {
  const data = block.data
  const active = data.links.filter((link) => link.enabled)
  const justify = data.alignment === "center" ? "center" : data.alignment === "right" ? "flex-end" : "flex-start"

  return (
    <div className="nl-socials-block" style={{ display: "flex", justifyContent: justify }}>
      {active.length === 0 ? (
        <span className="nl-socials-empty">Enable at least one network in the settings panel</span>
      ) : (
        <div className="nl-socials-row">
          {active.map((link) => {
            const Icon = PLATFORM_ICONS[link.platform]
            return (
              <span
                key={link.platform}
                className="nl-social-bubble"
                style={{
                  width: data.iconSize * 2,
                  height: data.iconSize * 2,
                  backgroundColor: data.iconColor || "#737373",
                  color: "#ffffff",
                }}
                title={PLATFORM_LABELS[link.platform]}
              >
                <Icon size={data.iconSize} />
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}
