import { CONTACT, PRICING_NOTE, SITE_NAME, machines } from "../../lib/siteContent";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ company: SITE_NAME, pricing: PRICING_NOTE, contact: CONTACT, machines });
}
