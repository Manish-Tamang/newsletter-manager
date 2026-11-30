const IMAGE = `{ alt, hotspot, crop, asset->{ _id, url, metadata { lqip, dimensions { width, height } } } }`

export const NEWSLETTER_FIELDS = `
  _id,
  _type,
  _updatedAt,
  title,
  kind,
  subject,
  previewText,
  status,
  fromEmail,
  scheduledFor,
  sentAt,
  campaignId,
  theme,
  blocks[]{
    ...,
    _key,
    _type,
    _type == "logoBlock" => { "uploadedUrl": image.asset->url, image ${IMAGE} },
    _type == "headerBlock" => { "uploadedUrl": logo.asset->url, logo ${IMAGE} },
    _type == "imageBlock" => { "uploadedUrl": image.asset->url, image ${IMAGE} },
    _type == "cardBlock" => { "uploadedUrl": image.asset->url, image ${IMAGE} },
    _type == "columnsBlock" => { "uploadedUrl": rightImageAsset.asset->url, rightImageAsset ${IMAGE} }
  }
`

export const NEWSLETTERS_QUERY = `*[_type == "newsletter" && kind == $kind] | order(_updatedAt desc){
  _id, _updatedAt, title, kind, subject, status, campaignId, "blockCount": count(blocks)
}`

export const NEWSLETTER_BY_ID_QUERY = `*[_type == "newsletter" && _id == $id][0]{ ${NEWSLETTER_FIELDS} }`

export const NEWSLETTER_BY_CAMPAIGN_QUERY = `*[_type == "newsletter" && campaignId == $campaignId][0]{ ${NEWSLETTER_FIELDS} }`

export const MEDIA_QUERY = `*[_type == "media"] | order(_createdAt desc){
  _id, _createdAt, title, usage, tags, image ${IMAGE}
}`
