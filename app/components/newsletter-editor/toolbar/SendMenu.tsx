"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { Check, Loader2 } from "lucide-react"

const RECIPIENT_KEY = "patra_send_recipient"
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; to: string } | { kind: "error"; message: string }

/** Sends the current email to one address, as a normal email (no "[TEST]" tag). */
export function SendMenu({ getHtml }: { getHtml: () => string | null }) {
  const [open, setOpen] = useState(false)
  const [to, setTo] = useState("")
  const [subject, setSubject] = useState("")
  const [fromEmail, setFromEmail] = useState("")
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setTo(localStorage.getItem(RECIPIENT_KEY) ?? "")
  }, [])

  useEffect(() => {
    if (!open) return
    requestAnimationFrame(() => inputRef.current?.focus())
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const send = async (event: FormEvent) => {
    event.preventDefault()
    const recipient = to.trim()
    if (!EMAIL.test(recipient)) {
      setStatus({ kind: "error", message: "Enter a valid email address" })
      return
    }
    if (!subject.trim()) {
      setStatus({ kind: "error", message: "Add a subject line" })
      return
    }
    const html = getHtml()
    if (!html) {
      setStatus({ kind: "error", message: "Add a block before sending" })
      return
    }
    setStatus({ kind: "sending" })
    localStorage.setItem(RECIPIENT_KEY, recipient)
    try {
      const response = await fetch("/api/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: recipient,
          subject: subject.trim(),
          html,
          from: fromEmail.trim() || undefined,
        }),
      })
      const json = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        setStatus({ kind: "error", message: json.error || "The email could not be sent" })
        return
      }
      setStatus({ kind: "sent", to: recipient })
    } catch {
      setStatus({ kind: "error", message: "Could not reach the server" })
    }
  }

  const sending = status.kind === "sending"

  return (
    <div className="nl-test-menu" ref={rootRef}>
      <button
        type="button"
        className="nl-send-trigger"
        onClick={() => {
          setOpen((value) => !value)
          if (!sending) setStatus({ kind: "idle" })
        }}
        aria-expanded={open}
      >
        Send
      </button>
      {open ? (
        <form className="nl-test-popover nl-send-popover" onSubmit={send}>
          <p className="nl-test-title">Send this email</p>
          <label className="nl-test-field">
            <span>To</span>
            <input
              ref={inputRef}
              className="nl-input"
              type="email"
              value={to}
              placeholder="name@example.com"
              onChange={(event) => setTo(event.target.value)}
              disabled={sending}
            />
          </label>
          <label className="nl-test-field">
            <span>Subject</span>
            <input
              className="nl-input"
              value={subject}
              placeholder="What this email is about"
              onChange={(event) => setSubject(event.target.value)}
              disabled={sending}
            />
          </label>
          <label className="nl-test-field">
            <span>From (optional)</span>
            <input
              className="nl-input"
              type="email"
              value={fromEmail}
              placeholder="Default sender"
              onChange={(event) => setFromEmail(event.target.value)}
              disabled={sending}
            />
          </label>
          <p className="nl-test-note">Goes to one address as a normal email. Send to subscribers from Campaigns.</p>
          {status.kind === "error" ? <p className="nl-test-status nl-is-error">{status.message}</p> : null}
          {status.kind === "sent" ? (
            <p className="nl-test-status nl-is-sent">
              <Check size={12} />
              Sent to {status.to}
            </p>
          ) : null}
          <button type="submit" className="nl-test-send nl-send-now" disabled={sending}>
            {sending ? <Loader2 size={13} className="nl-spin" /> : null}
            {sending ? "Sending" : "Send"}
          </button>
        </form>
      ) : null}
    </div>
  )
}
