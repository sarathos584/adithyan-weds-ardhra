import { renderInvitation } from "../invitation-document";
import { isSide, sides } from "../invitations";

export const dynamicParams = false;

export function generateStaticParams() {
  return sides.map((side) => ({ side }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ side: string }> }) {
  const { side } = await params;
  if (!isSide(side)) return new Response(null, { status: 404 });

  return renderInvitation(side, `/${side}`);
}
