import { MessageCircle, PhoneCall } from "lucide-react";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href="tel:+255070000123"
        aria-label="Emergency call"
        className="group relative size-14 grid place-items-center rounded-full bg-emergency text-emergency-foreground shadow-elegant"
        style={{ animation: "pulse-ring 2s infinite" }}
      >
        <PhoneCall className="size-6" />
        <span className="absolute right-full mr-3 whitespace-nowrap rounded-md bg-foreground text-background px-2 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
          Emergency
        </span>
      </a>
      <a
        href="https://wa.me/255004000321"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="group relative size-14 grid place-items-center rounded-full bg-whatsapp text-white shadow-elegant hover:scale-105 transition-transform"
      >
        <MessageCircle className="size-6" />
        <span className="absolute right-full mr-3 whitespace-nowrap rounded-md bg-foreground text-background px-2 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
