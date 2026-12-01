import LegalArchive from "../../components/legal-archive"
import { PRIVACY_POLICY } from "../../lib/legal-versions"

export default function PrivacyArchive() {
  return <LegalArchive doc={PRIVACY_POLICY} />
}
