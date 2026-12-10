import { cookies } from "next/headers";
import { CODE_RE, cookieName, openOffer } from "@/lib/offers";
import { PinGate } from "@/components/offer/PinGate";
import { OfferView } from "@/components/offer/OfferView";
import { unlock } from "./actions";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ kod: string }> };

export default async function OfferPage({ params }: Props) {
  const { kod } = await params;
  const code = CODE_RE.test(kod) ? kod : "";
  const pin = (await cookies()).get(cookieName)?.value ?? "";
  const offer = code && pin ? openOffer(code, pin) : null;

  // Nieistniejący link wygląda tak samo jak istniejący: zawsze prośba o PIN.
  if (!offer) return <PinGate action={unlock.bind(null, code)} />;
  return <OfferView offer={offer} />;
}
