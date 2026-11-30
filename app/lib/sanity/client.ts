import { createClient, type SanityClient } from "@sanity/client"
import { apiVersion, dataset, projectId } from "./env"

/** Public, cached reads of published documents. Safe in the browser. */
export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
})

let readClient: SanityClient | null = null
let writeClient: SanityClient | null = null

function assertServer(name: string) {
  if (typeof window !== "undefined") {
    throw new Error(`${name} uses a secret token and must only run on the server (route handlers, server actions).`)
  }
}

function serverToken(kind: "read" | "write"): string {
  const token =
    process.env.SANITY_API_READ_WRITE_TOKEN ||
    (kind === "read" ? process.env.SANITY_API_READ_TOKEN : process.env.SANITY_API_WRITE_TOKEN)
  if (!token) throw new Error("Missing SANITY_API_READ_WRITE_TOKEN. Add an Editor token to app/.env")
  return token
}

/** Server-only reads that include drafts. Uses SANITY_API_READ_WRITE_TOKEN. */
export function getReadClient(): SanityClient {
  assertServer("getReadClient")
  const token = serverToken("read")
  readClient ??= createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: "drafts" })
  return readClient
}

/** Server-only writes (create, patch, delete, asset uploads). Uses SANITY_API_READ_WRITE_TOKEN. */
export function getWriteClient(): SanityClient {
  assertServer("getWriteClient")
  const token = serverToken("write")
  writeClient ??= createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: "raw" })
  return writeClient
}
