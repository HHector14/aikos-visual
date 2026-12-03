export default function About() {
    const items = [
        { title: "Primero, escuchamos", description: "Entendemos qué quieres contar y a quién quieres llegar." },
        { title: "Después, creamos", description: "Diseñamos la sesión o cobertura con una intención clara." },
        { title: "Hacemos que se vea", description: "Fotografía, video y perspectivas aéreas para darle vista." }
    ]

    return (
        <div className="w-full bg-blue-950/50 z-10">
            <section
                id="about"
                className="scroll-mt-20 max-w-7xl mx-auto px-8 py-20 text-white
                           grid grid-cols-1 gap-10
                           lg:grid-cols-12 lg:gap-16 lg:items-start"
            >
                {/* Columna izquierda en desktop (arriba en móvil) */}
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                        La idea es tuya. La mirada es nuestra.
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100/80 font-normal leading-relaxed">
                        Somos Andrés y Juan. Aikos nace de una idea sencilla: todo tiene algo que vale la pena mostrar. Nosotros buscamos el ángulo, el ritmo y la historia para hacerlo.
                    </p>
                </div>

                {/* Columna derecha en desktop (abajo en móvil) */}
                <div className="lg:col-span-7 flex flex-col border-t border-blue-900/80">
                    {items.map((item, index) => (
                        <div key={index} className="group">
                            <div className="py-6 flex items-start gap-6 md:gap-10">
                                <div className="pt-1 shrink-0">
                                    <span className="text-sm md:text-base font-mono text-blue-400/90 tracking-wider">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-1.5 max-w-2xl">
                                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-blue-100/70 text-base leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                            <hr className="border-blue-900/60 transition-colors group-hover:border-blue-700/60" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}