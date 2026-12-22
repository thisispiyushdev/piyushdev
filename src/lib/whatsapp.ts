const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/^\+/, "");
const destination = number && /^[1-9]\d{7,14}$/.test(number) ? number : "918799702542";
export const whatsappUrl = "https://wa.me/" + destination;
