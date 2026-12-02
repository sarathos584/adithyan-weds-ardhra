import { renderInvitation } from "./invitation-document";

export const dynamic = "force-static";

export function GET() {
  return renderInvitation("bride", "/");
}
