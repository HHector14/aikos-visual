"use client";
import { useEffect, useState, SyntheticEvent } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber?: string; // Formato internacional sin '+', ej: "524491234567"
}

export default function ContactModal({
  isOpen,
  onClose,
  whatsappNumber = "524490000000",
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [speciality, setSpeciality] = useState("Spaces");
  const [message, setMessage] = useState("");

  // Cerrar con tecla Escape y bloquear el scroll del body cuando está abierto
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const text = `Hola AIKOS, soy *${name.trim()}*.
*Especialidad:* ${speciality}
*Idea:* ${message.trim()}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Contenedor del Modal */}
      <div
        className="relative w-full max-w-4xl bg-[#F6F4EF] text-[#1A1A1A] px-6 py-8 sm:px-12 sm:py-12 md:px-16 md:py-14 shadow-2xl my-auto transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón Cerrar (X) */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-5 right-5 sm:top-8 sm:right-8 w-10 h-10 rounded-full bg-[#ECE9E1] hover:bg-[#E0DCD1] flex items-center justify-center text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <span className="w-6 h-px bg-[#1A1A1A]/60" />
          <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#1A1A1A]/75 font-medium">
            Hablemos de tu idea
          </span>
        </div>

        {/* Título y subtítulo */}
        <h2
          id="modal-title"
          className="text-3xl sm:text-4xl md:text-[42px] font-light tracking-tight text-[#111111] mb-3 sm:mb-4 leading-tight"
        >
          ¿Qué tienes en mente?
        </h2>
        <p className="text-sm sm:text-base text-[#333333] font-light mb-7 sm:mb-9">
          Cuéntanos tu idea y prepara un mensaje para enviarlo al WhatsApp de AIKOS.
        </p>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          {/* Nombre */}
          <div>
            <label
              className="block text-xs sm:text-sm text-[#1A1A1A] mb-2"
              htmlFor="name"
            >
              Tu nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="¿Cómo te llamas?"
              className="w-full bg-[#ECE9E1]/80 border border-[#C8C4BA] px-4 py-3 sm:py-3.5 text-sm sm:text-base text-[#1A1A1A] placeholder:text-[#8A8780] focus:outline-none focus:border-[#1E3572] transition-colors"
            />
          </div>

          {/* Especialidad */}
          <div>
            <label
              className="block text-xs sm:text-sm text-[#1A1A1A] mb-2"
              htmlFor="speciality"
            >
              Especialidad
            </label>
            <div className="relative">
              <select
                id="speciality"
                name="speciality"
                required
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
                className="w-full appearance-none bg-[#ECE9E1]/80 border border-[#C8C4BA] px-4 py-3 sm:py-3.5 pr-10 text-sm sm:text-base text-[#1A1A1A] focus:outline-none focus:border-[#1E3572] transition-colors cursor-pointer"
              >
                <option value="Spaces">Spaces</option>
                <option value="Arquitectura">Arquitectura</option>
                <option value="Inmuebles">Inmuebles</option>
                <option value="Hospitalidad">Hospitalidad</option>
              </select>

              {/* Flecha personalizada del Select */}
              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#1A1A1A]">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>

          {/* Mensaje */}
          <div>
            <label
              className="block text-xs sm:text-sm text-[#1A1A1A] mb-2"
              htmlFor="message"
            >
              Cuéntanos tu idea
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Qué necesitas, dónde y para cuándo..."
              className="w-full bg-[#ECE9E1]/80 border border-[#C8C4BA] px-4 py-3 text-sm sm:text-base text-[#1A1A1A] placeholder:text-[#8A8780] focus:outline-none focus:border-[#1E3572] transition-colors resize-y"
            />
          </div>

          {/* Botón Submit */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1E3572] hover:bg-[#162857] text-white text-sm sm:text-base font-normal px-7 py-3.5 sm:py-4 rounded-full transition-colors cursor-pointer"
            >
              <span>Preparar mensaje de WhatsApp</span>
              <span aria-hidden="true" className="text-base leading-none">
                ↗
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}