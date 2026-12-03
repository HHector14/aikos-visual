"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import Linknb from "./Linknb";
import ContactModal from "../sections/ContactModal";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const contactSubmenu = [
  { title: "Cuentanos tu idea", href: "/", action: "idea" },
  { title: "Quiénes somos", href: "/#about" },
  { title: "Preguntas frecuentes", href: "/#faq" },
];

const universeSubmenu = [
  { title: "Spaces", href: "/universes/Spaces" },
  { title: "Sports", href: "/universes/Sports" },
  { title: "Studio", href: "/universes/Studio" },
  { title: "Events", href: "/universes/Events" },
  { title: "Brands", href: "/universes/Brands" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isUniverseOpen, setIsUniverseOpen] = useState(false);
  const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);

  const closeAll = () => {
    setIsOpen(false);
    setIsContactOpen(false);
    setIsUniverseOpen(false);
  };

  const openIdeaModal = () => {
    closeAll(); // cierra menús
    setIsIdeaModalOpen(true); // abre modal
  };

  return (
    <>
      <header
        className={`${montserrat.className} fixed top-0 left-0 w-full z-50 bg-slate-950/40 border-b border-white/10 transition-all duration-300`}
      >
        <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-22">
            <div className="flex items-center h-full">
              <Link href="/" className="relative w-auto flex items-center">
                <Image
                  src={"/aikos_evoluciona.svg"}
                  alt="Logotipo"
                  width={150}
                  height={60}
                  className="h-20 w-auto object-contain"
                  priority
                />
              </Link>
            </div>

            <div className="hidden md:flex md:items-center space-x-6">
              <Linknb
                href="/universes/Spaces"
                title="Spaces"
                className="text-xs"
              />
              <Linknb
                href="/universes/Sports"
                title="Sports"
                className="text-xs"
              />
              <Linknb
                href="/universes/Studio"
                title="Studio"
                className="text-xs"
              />
              <Linknb
                href="/universes/Events"
                title="Events"
                className="text-xs"
              />
              <Linknb
                href="/universes/Brands"
                title="Brands"
                className="text-xs"
              />
              {/* Submenú Contáctanos (Desktop) */}
              <div
                className="relative group"
                onMouseEnter={() => setIsContactOpen(true)}
                onMouseLeave={() => setIsContactOpen(false)}
              >
                <button
                  onClick={() => setIsContactOpen(!isContactOpen)}
                  className="flex items-center gap-1.5 text-white hover:text-gray-300 border border-white/40 hover:border-white/70 bg-white/10 hover:bg-white/10 rounded-full px-5 py-3 text-xs font-light transition-all duration-300 focus:outline-none"
                >
                  Contáctanos
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isContactOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Dropdown flotante */}
                {isContactOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-gray-950/90 backdrop-blur-md border border-white/10 rounded-lg shadow-xl py-2 flex flex-col z-50">
                    {contactSubmenu.map((item) =>
                      item.action === "idea" ? (
                        <button
                          key={item.title}
                          onClick={openIdeaModal}
                          className="px-4 py-2 text-left hover:bg-white/10 text-xs text-white"
                        >
                          {item.title}
                        </button>
                      ) : (
                        <Linknb
                          key={item.title}
                          href={item.href}
                          title={item.title}
                          className="px-4 py-2 hover:bg-white/10 text-xs"
                        />
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none p-2"
                aria-label="Abrir menú"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`md:hidden absolute top-20 left-0 w-full bg-gray-950/95 backdrop-blur-md shadow-lg transition-all duration-300 ease-in-out ${isOpen ? "opacity-100 max-h-96 py-4" : "opacity-0 max-h-0 overflow-hidden py-0"}`}
        >
          <div className="flex flex-col px-6 space-y-3">
            {/* Acordeón Universos (Mobile) */}
            <div className="border-t border-white/10 pt-2">
              <button
                onClick={() => setIsUniverseOpen(!isUniverseOpen)}
                className="w-full flex items-center justify-between text-white py-2 text-base font-medium focus:outline-none"
              >
                <span>Universos</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isUniverseOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Opciones desplegadas en móvil */}
              <div
                className={`flex flex-col pl-4 space-y-2 overflow-hidden transition-all duration-300 ${isUniverseOpen ? "max-h-40 py-2" : "max-h-0"}`}
              >
                {universeSubmenu.map((item) => (
                  <Linknb
                    key={item.title}
                    href={item.href}
                    title={item.title}
                    setIsOpen={closeAll}
                    className="text-xs text-gray-300 hover:text-white"
                  />
                ))}
              </div>
            </div>
            {/* Acordeón Contáctanos (Mobile) */}
            <div className="border-t border-white/10 pt-2">
              <button
                onClick={() => setIsContactOpen(!isContactOpen)}
                className="w-full flex items-center justify-between text-white py-2 text-base font-medium focus:outline-none"
              >
                <span>Contáctanos</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isContactOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Opciones desplegadas en móvil */}
              <div
                className={`flex flex-col pl-4 space-y-2 overflow-hidden transition-all duration-300 ${isContactOpen ? "max-h-40 py-2" : "max-h-0"}`}
              >
                {contactSubmenu.map((item) =>
                  item.action === "idea" ? (
                    <button
                      key={item.title}
                      onClick={openIdeaModal}
                      className="text-left text-sm text-gray-300 hover:text-white"
                    >
                      {item.title}
                    </button>
                  ) : (
                    <Linknb
                      key={item.title}
                      href={item.href}
                      title={item.title}
                      setIsOpen={closeAll}
                      className="text-sm text-gray-300 hover:text-white"
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
      <ContactModal
        isOpen={isIdeaModalOpen}
        onClose={() => setIsIdeaModalOpen(false)}
        whatsappNumber="4426016109"
      />
    </>
  );
}
