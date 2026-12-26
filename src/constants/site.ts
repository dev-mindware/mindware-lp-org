export const SITE_URL = "https://www.mindware.ao";

/** Número principal da Mindware. Alterar aqui propaga a toda a aplicação. */
export const PHONE_DISPLAY = "+244 943 100 922";
export const PHONE_E164 = "+244943100922";
export const PHONE_JSON_LD = "+244-943-100-922";

/** O WhatsApp exige o número com o indicativo do país, sem o `+`. */
export const WHATSAPP_URL = `https://api.whatsapp.com/send/?phone=${PHONE_E164.slice(1)}&text&type=phone_number&app_absent=0`;

/** Conversa no WhatsApp com indicativo do país e mensagem já escrita. */
export const whatsappUrl = (text: string) =>
  `https://wa.me/${PHONE_E164.slice(1)}?text=${encodeURIComponent(text)}`;

export const CONTACT_EMAIL = "geral@mindware.ao";
