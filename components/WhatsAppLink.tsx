import type { AnchorHTMLAttributes } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  botao?: string;
};

/** Link de WhatsApp. O prop `botao` é só um rótulo semântico (sem rastreamento no template). */
export function WhatsAppLink({ botao: _botao, children, ...rest }: Props) {
  return (
    <a href={whatsappUrl()} {...rest}>
      {children}
    </a>
  );
}
