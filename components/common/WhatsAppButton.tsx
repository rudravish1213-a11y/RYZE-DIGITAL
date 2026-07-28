import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/constants/site";
export function WhatsAppButton(){return <a className="whatsapp" href={WHATSAPP_LINK} target="_blank" aria-label="Chat with RYZE Digital on WhatsApp"><MessageCircle size={21}/></a>}
