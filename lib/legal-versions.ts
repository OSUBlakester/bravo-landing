/**
 * Version history for the published legal documents.
 *
 * The Privacy Policy and Terms of Service both promise that previous versions
 * are archived (at /privacy/archive and /terms/archive). This file is that
 * archive's source of truth.
 *
 * When a document is materially revised:
 *   1. Save the outgoing version as a static file, e.g.
 *      public/legal/privacy-2026-09-01.html
 *   2. Add it below with `supersededOn` set to the new version's effective date.
 *   3. Add the new current version with `current: true` and drop that flag
 *      from the old one.
 *
 * Keeping the list here rather than in page markup means the archive pages
 * never need editing, and neither does the generated privacy.jsx / terms.jsx.
 */

export type LegalVersion = {
  /** Effective date, ISO 8601, used for sorting and <time> values. */
  effective: string
  /** Effective date as the documents themselves write it. */
  label: string
  /** Where this version can be read. */
  href: string
  /** True for the version currently in force. Exactly one per document. */
  current?: boolean
  /** Effective date of the version that replaced this one, if any. */
  supersededOn?: string
}

export type LegalDocument = {
  /** Document title, as it appears at the top of the document. */
  title: string
  /** Canonical path of the live document. */
  href: string
  /** Canonical path of this archive page. */
  archiveHref: string
  /** Newest first. */
  versions: LegalVersion[]
}

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  href: "/privacy",
  archiveHref: "/privacy/archive",
  versions: [
    { effective: "2026-09-01", label: "September 1, 2026", href: "/privacy", current: true },
  ],
}

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  href: "/terms",
  archiveHref: "/terms/archive",
  versions: [
    { effective: "2026-09-01", label: "September 1, 2026", href: "/terms", current: true },
  ],
}
