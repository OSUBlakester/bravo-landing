import Head from "next/head"
import { ArrowLeft, FileText } from "lucide-react"
import type { LegalDocument } from "../lib/legal-versions"

/**
 * Renders the version archive for one legal document. Both the Privacy Policy
 * and the Terms of Service promise an archive of previous versions; this is it.
 *
 * Visual language matches pages/privacy.jsx and pages/terms.jsx, which render a
 * bare <main> with no site chrome, so a back link is the only way out.
 */
export default function LegalArchive({ doc }: { doc: LegalDocument }) {
  const current = doc.versions.find((v) => v.current)
  const superseded = doc.versions.filter((v) => !v.current)

  return (
    <>
      <Head>
        <title>{`${doc.title} Archive | Talk With Bravo`}</title>
        <meta
          name="description"
          content={`Previous versions of the Bravo ${doc.title}, with the date each one took effect.`}
        />
      </Head>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <a
          href={doc.href}
          className="inline-flex items-center gap-2 text-sm font-medium text-orange-700 underline underline-offset-4 hover:text-orange-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to the {doc.title}
        </a>

        <span className="mt-8 inline-block text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
          Bravo
        </span>
        <h1 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">{doc.title} Archive</h1>
        <div className="mt-5 h-1 w-16 rounded-full bg-orange-600" />
        <p className="mt-6 text-lg text-gray-600">
          Every version of the {doc.title} we have published, with the date each one took effect.
        </p>

        {current && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-gray-900">In force now</h2>
            <div className="mt-4 rounded-xl border-2 border-orange-200 bg-orange-50 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Current
                </span>
                <span className="text-sm text-gray-700">
                  Effective <time dateTime={current.effective}>{current.label}</time>
                </span>
              </div>
              <a
                href={current.href}
                className="mt-4 inline-flex items-center gap-2 font-semibold text-orange-700 underline underline-offset-4 hover:text-orange-800"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Read the {doc.title}
              </a>
            </div>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-gray-900">Previous versions</h2>

          {superseded.length === 0 ? (
            <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-5">
              <p className="text-gray-700">
                There are none yet. The {doc.title} has not been materially revised since it was
                first published on{" "}
                <time dateTime={current?.effective}>{current?.label}</time>, so the version above is
                the only one that has ever been in force.
              </p>
              <p className="mt-3 text-gray-700">
                When we do revise it, the version being replaced will be listed here, and we will
                notify account holders in the app or by email before the change takes effect.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200">
              {superseded.map((v) => (
                <li key={v.effective} className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-white p-5">
                  <a
                    href={v.href}
                    className="font-semibold text-orange-700 underline underline-offset-4 hover:text-orange-800"
                  >
                    Version of <time dateTime={v.effective}>{v.label}</time>
                  </a>
                  {v.supersededOn && (
                    <span className="text-sm text-gray-600">
                      Replaced <time dateTime={v.supersededOn}>{v.supersededOn}</time>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-10 text-sm text-gray-600">
          Questions about a change? Email{" "}
          <a
            href="mailto:admin@talkwithbravo.com"
            className="text-orange-700 underline underline-offset-4 hover:text-orange-800"
          >
            admin@talkwithbravo.com
          </a>
          .
        </p>
      </main>
    </>
  )
}
