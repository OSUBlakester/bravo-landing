import LegalArchive from "../../components/legal-archive"
import { TERMS_OF_SERVICE } from "../../lib/legal-versions"

export default function TermsArchive() {
  return <LegalArchive doc={TERMS_OF_SERVICE} />
}
