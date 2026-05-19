import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      className="
      fixed
      bottom-6
      right-6
      w-16
      h-16
      rounded-full
      bg-[#25D366]
      flex
      items-center
      justify-center
      shadow-lg
      z-50
      hover:scale-110
      duration-300
    "
    >
      <MessageCircle size={30} color="white" />
    </a>
  );
}