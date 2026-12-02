import { notFound } from "next/navigation";
import { cardMetadata, WeddingCard } from "../../card/wedding-card";
import { isSide, sides } from "../../invitations";

type Props = { params: Promise<{ side: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sides.map((side) => ({ side }));
}

export async function generateMetadata({ params }: Props) {
  const { side } = await params;
  if (!isSide(side)) notFound();
  return cardMetadata(side);
}

export default async function DigitalCardPage({ params }: Props) {
  const { side } = await params;
  if (!isSide(side)) notFound();
  return <WeddingCard side={side} />;
}
