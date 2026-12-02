import { cardMetadata, WeddingCard } from "./wedding-card";

export const metadata = cardMetadata("bride");

export default function CardPage() {
  return <WeddingCard side="bride" />;
}
