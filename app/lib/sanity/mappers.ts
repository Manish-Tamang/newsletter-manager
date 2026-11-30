import { BLOCK_TEMPLATES, type BlockData, type BlockType, type NewsletterBlock } from "@/components/newsletter-editor/core/types"
import { normalizeTheme, type EditorDocument, type EmailTheme } from "@/components/newsletter-editor/core/theme"
import { blocksToHtml } from "@/components/newsletter-editor/core/html"

type SanityImage = { _type?: "image"; asset?: { _ref?: string; _id?: string; url?: string }; alt?: string; [key: string]: unknown }

export interface SanityBlock {
  _key: string
  _type: string
  locked?: boolean
  hidden?: boolean
  uploadedUrl?: string | null
  [field: string]: unknown
}

export interface SanityNewsletter {
  _id?: string
  _type: "newsletter"
  _updatedAt?: string
  title: string
  kind: "email" | "template"
  subject?: string
  previewText?: string
  status?: "draft" | "scheduled" | "sent"
  fromEmail?: string
  scheduledFor?: string
  sentAt?: string
  campaignId?: number
  theme?: Partial<EmailTheme> & { _type?: "emailTheme" }
  blocks?: SanityBlock[]
  renderedHtml?: string
}

export type NewsletterMeta = Omit<SanityNewsletter, "_type" | "theme" | "blocks" | "renderedHtml" | "_updatedAt">

/** Which editor field holds the URL for each block's uploaded Sanity image. */
const UPLOAD_FIELDS: Partial<Record<BlockType, { image: string; url: string; alt?: string }>> = {
  logo: { image: "image", url: "src", alt: "alt" },
  header: { image: "logo", url: "logoUrl" },
  image: { image: "image", url: "src", alt: "alt" },
  card: { image: "image", url: "imageUrl", alt: "imageAlt" },
  columns: { image: "rightImageAsset", url: "rightImage" },
}

const toSanityType = (type: BlockType) => `${type}Block`
const toEditorType = (sanityType: string) => sanityType.replace(/Block$/, "") as BlockType

function keyed<T extends { id: string }>(items: T[] | undefined, _type: string) {
  return (items ?? []).map(({ id, ...rest }) => ({ _key: id, _type, ...rest }))
}

function unkeyed(items: unknown): { id: string; [key: string]: unknown }[] {
  if (!Array.isArray(items)) return []
  return items.map(({ _key, _type, ...rest }: { _key: string; _type?: string; [key: string]: unknown }) => ({
    id: _key,
    ...rest,
  }))
}

/**
 * Editor document → Sanity blocks. Pass the blocks currently stored in Sanity as `previous`
 * so images uploaded in the Studio are kept when the editor saves over them.
 */
export function blocksToSanity(blocks: NewsletterBlock[], previous: SanityBlock[] = []): SanityBlock[] {
  const previousByKey = new Map(previous.map((block) => [block._key, block]))

  return blocks.map((block) => {
    const data = { ...(block.data as unknown as Record<string, unknown>) }

    if (block.type === "list") data.items = keyed(data.items as { id: string }[], "listItem")
    if (block.type === "links") data.items = keyed(data.items as { id: string }[], "linkItem")
    if (block.type === "socials") {
      data.links = ((data.links as { platform: string }[]) ?? []).map((link) => ({
        _key: link.platform,
        _type: "socialLink",
        ...link,
      }))
    }

    const out: SanityBlock = { _key: block.id, _type: toSanityType(block.type), ...data }
    if (block.locked) out.locked = true
    if (block.hidden) out.hidden = true

    const upload = UPLOAD_FIELDS[block.type]
    const before = previousByKey.get(block.id)
    if (upload && before?.[upload.image]) {
      const stillUsingUpload = !data[upload.url] || data[upload.url] === before.uploadedUrl
      if (stillUsingUpload) {
        out[upload.image] = stripResolvedAsset(before[upload.image] as SanityImage)
        if (data[upload.url] === before.uploadedUrl) out[upload.url] = ""
      }
    }
    return out
  })
}

function stripResolvedAsset(image: SanityImage): SanityImage {
  const ref = image.asset?._ref ?? image.asset?._id
  const { asset: _asset, ...rest } = image
  return ref ? { ...rest, _type: "image", asset: { _ref: ref } } : rest
}

/** Sanity blocks → editor blocks. Uploaded images become plain URLs the editor can render. */
export function blocksFromSanity(blocks: SanityBlock[] = []): NewsletterBlock[] {
  return blocks
    .filter((block) => toEditorType(block._type) in BLOCK_TEMPLATES)
    .map((block) => {
      const type = toEditorType(block._type)
      const { _key, _type, locked, hidden, uploadedUrl, ...rest } = block
      const data: Record<string, unknown> = { ...BLOCK_TEMPLATES[type](), ...rest }

      const upload = UPLOAD_FIELDS[type]
      if (upload) {
        const image = data[upload.image] as SanityImage | undefined
        if (uploadedUrl) data[upload.url] = uploadedUrl
        if (upload.alt && image?.alt && !data[upload.alt]) data[upload.alt] = image.alt
        delete data[upload.image]
      }
      if (type === "list" || type === "links") data.items = unkeyed(data.items)
      if (type === "socials" && Array.isArray(data.links)) {
        data.links = (data.links as { _key: string; _type?: string }[]).map(({ _key: _k, _type: _t, ...link }) => link)
      }

      const editorBlock: NewsletterBlock = { id: _key, type, data: data as unknown as BlockData }
      if (locked) editorBlock.locked = true
      if (hidden) editorBlock.hidden = true
      return editorBlock
    })
}

/** Editor document + metadata → a full `newsletter` document ready for create/createOrReplace/patch. */
export function toSanityNewsletter(
  doc: EditorDocument,
  meta: NewsletterMeta,
  previousBlocks: SanityBlock[] = []
): SanityNewsletter {
  return {
    ...meta,
    _type: "newsletter",
    theme: { _type: "emailTheme", ...doc.theme },
    blocks: blocksToSanity(doc.blocks, previousBlocks),
    renderedHtml: doc.blocks.length > 0 ? blocksToHtml(doc.blocks, doc.theme) : "",
  }
}

/** A `newsletter` fetched with NEWSLETTER_FIELDS → the editor's document shape. */
export function fromSanityNewsletter(newsletter: SanityNewsletter): EditorDocument {
  const { _type, ...theme } = newsletter.theme ?? {}
  return {
    version: 2,
    theme: normalizeTheme(theme),
    blocks: blocksFromSanity(newsletter.blocks),
  }
}
