"use client";

import { useState } from "react";

export interface FuncionalidadeItem {
  id: string;
  titulo: string;
  resumo: string;
  descricaoCompleta: string;
  beneficioPratico: string;
  icone: React.ReactNode;
}

interface FuncionalidadesGridProps {
  tituloSecao?: string;
  subtituloSecao?: string;
  itens: FuncionalidadeItem[];
  whatsappUrl: string;
}

export default function FuncionalidadesGrid({
  tituloSecao = "Funcionalidades do Sistema",
  subtituloSecao = "Clique em cada recurso para entender como ele resolve a rotina da sua barbearia.",
  itens,
  whatsappUrl,
}: FuncionalidadesGridProps) {
  const [selecionado, setSelecionado] = useState<FuncionalidadeItem | null>(null);

  return (
    <section className="max-w-6xl mx-auto mt-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-3">
          {tituloSecao}
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">{subtituloSecao}</p>
      </div>

      {/* Grade de Cards Clicáveis */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {itens.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelecionado(item)}
            className="group bg-[#11182d] border border-[#FFD700]/20 hover:border-[#FFD700] rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 shadow-lg cursor-pointer"
          >
            <div className="text-[#FFD700] mb-5 transition-transform duration-300 group-hover:scale-110">
              {item.icone}
            </div>

            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
              {item.titulo}
            </h3>

            <div className="w-10 h-[2px] bg-[#FFD700]/40 group-hover:bg-[#FFD700] mb-4 transition-colors" />

            <span className="text-xs font-semibold tracking-widest uppercase text-[#FFD700] group-hover:underline">
              Ver Detalhes
            </span>
          </button>
        ))}
      </div>

      {/* Modal de Detalhes ao Clicar */}
      {selecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelecionado(null)}
        >
          <div
            className="bg-[#0f1629] border-2 border-[#FFD700] rounded-2xl max-w-lg w-full p-8 text-left relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelecionado(null)}
              aria-label="Fechar"
              className="absolute top-4 right-4 text-gray-400 hover:text-[#FFD700] text-2xl leading-none cursor-pointer"
            >
              ×
            </button>

            <div className="flex items-center gap-3 text-[#FFD700] mb-4">
              {selecionado.icone}
              <h3 className="text-2xl font-bold text-white">
                {selecionado.titulo}
              </h3>
            </div>

            <p className="text-gray-300 leading-relaxed mb-5">
              {selecionado.descricaoCompleta}
            </p>

            <div className="bg-[#0a0f1e] border border-[#FFD700]/30 rounded-xl p-4 mb-6">
              <p className="text-sm text-[#FFD700] font-semibold mb-1">
                Na prática para o seu negócio:
              </p>
              <p className="text-sm text-gray-300">
                {selecionado.beneficioPratico}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-3 bg-[#FFD700] text-[#0a0f1e] font-bold rounded-xl hover:brightness-110 transition"
              >
                Quero isso na minha barbearia
              </a>
              <button
                type="button"
                onClick={() => setSelecionado(null)}
                className="px-5 py-3 border border-gray-600 text-gray-300 rounded-xl hover:border-white hover:text-white transition cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}