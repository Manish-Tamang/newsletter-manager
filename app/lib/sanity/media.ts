import { getWriteClient } from "./client"

export interface UploadMediaInput {
  file: Blob | Buffer
  filename: string
  title?: string
  alt?: string
  usage?: "logo" | "photo" | "illustration" | "icon"
  tags?: string[]
}

/** Uploads an image to Sanity and creates a `media` document for it. Server only. */
export async function uploadMedia({ file, filename, title, alt, usage, tags }: UploadMediaInput) {
  const client = getWriteClient()
  const asset = await client.assets.upload("image", file, { filename })
  const doc = await client.create({
    _type: "media",
    title: title || filename,
    usage,
    tags,
    image: { _type: "image", alt: alt || "", asset: { _type: "reference", _ref: asset._id } },
  })
  return { mediaId: doc._id, assetId: asset._id, url: asset.url }
}
