// WhatsApp number used by the retreat pages: the chat links and the "WhatsApp Inquiry" text
// in every language. Other pages still have the same number written in their own files.
const WHATSAPP_COUNTRY_CODE = "91";
const WHATSAPP_LOCAL_NUMBER = "7895350563";

/** Number as shown to visitors. */
export const WHATSAPP_DISPLAY = `+${WHATSAPP_COUNTRY_CODE} ${WHATSAPP_LOCAL_NUMBER}`;

/** Chat link with a prefilled message. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_LOCAL_NUMBER}?text=${encodeURIComponent(message)}`;
