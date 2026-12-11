"use client";

import { useState } from "react";
// Caso queira reativar o componente de copyright depois, mantenha a linha abaixo:
// import Copyright from "@/components/copyright";

interface FuncionalidadeGestao {
  id: string;
  titulo: string;
  descricaoCompleta: string;
  beneficioPratico: string;
  icone: React.ReactNode;
}

const FUNCIONALIDADES: FuncionalidadeGestao[] = [
  {
    id: "visao-financeira",
    titulo: "Controle de Entradas e Saídas",
    descricaoCompleta:
      "Acompanhe o fluxo de caixa diário e mensal da empresa em um painel claro, separando faturamento, custos fixos, despesas operacionais e saldo líquido.",
    beneficioPratico:
      "Substitui planilhas soltas e anotações manuais por uma visão rápida da saúde financeira do negócio.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: "dashboard-indicadores",
    titulo: "Dashboards em Tempo Real",
    descricaoCompleta:
      "Indicadores visuais consolidados de vendas, metas, ticket médio e desempenho por período para acompanhar o ritmo da operação sem complicação.",
    beneficioPratico:
      "Você bate o olho na tela e sabe imediatamente se o mês está acima ou abaixo da meta.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M3 3v18h18" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </svg>
    ),
  },
  {
    id: "controle-estoque",
    titulo: "Gestão de Estoque e Insumos",
    descricaoCompleta:
      "Organize entradas, saídas e níveis mínimos de produtos ou insumos para evitar rupturas no atendimento ou compras desnecessárias.",
    beneficioPratico:
      "Evita descobrir na hora do pico que faltou um item essencial para a operação.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
  },
  {
    id: "clientes-fornecedores",
    titulo: "Cadastro de Clientes e Fornecedores",
    descricaoCompleta:
      "Centralize histórico de compras, contatos comerciais, prazos de pagamento e observações de clientes e fornecedores em um único banco de dados.",
    beneficioPratico:
      "Facilita negociações, recompra e organização administrativa sem depender de vários arquivos espalhados.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: "contas-pagar-receber",
    titulo: "Contas a Pagar e Receber",
    descricaoCompleta:
      "Controle vencimentos, parcelas e previsões de recebimento com alertas visuais para manter os compromissos da empresa sempre em dia.",
    beneficioPratico:
      "Reduz atrasos por esquecimento e dá previsibilidade de caixa para as próximas semanas.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    ),
  },
  {
    id: "niveis-acesso",
    titulo: "Permissões e Equipe",
    descricaoCompleta:
      "Defina o que cada colaborador pode visualizar ou editar dentro do painel, mantendo dados financeiros e estratégicos protegidos.",
    beneficioPratico:
      "Sua equipe opera a rotina do dia a dia com agilidade enquanto o gestor mantém o controle total.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: "relatorios-exportaveis",
    titulo: "Relatórios Gerenciais",
    descricaoCompleta:
      "Gere resumos por período, categoria ou produto mais vendido para analisar margens e apoiar decisões de crescimento.",
    beneficioPratico:
      "Identifique rapidamente quais produtos ou serviços trazem mais resultado para a empresa.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    ),
  },
  {
    id: "acesso-nuvem",
    titulo: "100% Web e Multi-Dispositivo",
    descricaoCompleta:
      "Acesse o sistema de gestão pelo computador do escritório, tablet ou smartphone sem precisar instalar programas pesados em cada máquina.",
    beneficioPratico:
      "Acompanhe sua empresa de onde estiver com dados sincronizados em nuvem.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

export default function AlphaPage() {
  const [funcionalidadeAtiva, setFuncionalidadeAtiva] =
    useState<FuncionalidadeGestao | null>(null);

  const whatsappUrl =
    "https://wa.me/5541995948068?text=Ol%C3%A1,%20tenho%20interesse%20no%20ALPHA%20GEST%C3%83O%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20acesso%20antecipado.";

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-6 md:p-10">
      {/* Seção 1: Apresentação Principal do Produto */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 pt-4">
        {/* Lado Esquerdo: Imagem */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/Painel-dashboard.webp"
            alt="Painel Administrativo Alpha Gestão"
            width={600}
            height={500}
            className="rounded-2xl shadow-xl border-2 border-[#FFD700] hover:scale-105 transition-transform duration-300 object-cover"
          />
        </div>

        {/* Lado Direito: Proposta Direta para o Gestor */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
              Sistema de Gestão Empresarial
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFD700]/15 text-[#FFD700] border border-[#FFD700]/40">
              Em Desenvolvimento • Acesso Antecipado
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700] mb-1">
            ALPHA GESTÃO
          </h1>

          <p className="text-lg text-gray-200 font-medium leading-relaxed">
            Centralize financeiro, estoque, vendas e indicadores da sua empresa
            em um painel moderno, rápido e fácil de operar — sem a complexidade
            dos sistemas antigos.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Clareza nos números:</strong>{" "}
            Acompanhe entradas, saídas, contas a pagar e resultados em tempo
            real para tomar decisões com segurança.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Operação integrada:</strong>{" "}
            Conecte vendas, estoque e equipe em um fluxo único, reduzindo
            retrabalho e falhas manuais.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Construído com empresas reais:</strong>{" "}
            Estamos selecionando negócios parceiros para participar da fase de
            implantação inicial com condições especiais.
          </p>

          <div className="flex flex-col gap-3 mt-4">
            <a
              className="px-6 text-center py-3 border-2 border-[#FFD700] text-[#FFD700] font-semibold hover:bg-[#FFD700] hover:text-[#0a0f1e] transition-all duration-300 ease-in-out rounded-xl"
              href="https://pedidos-delivery-nine.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Ver Protótipo / Pré-Visualização
            </a>

            <a
              className="px-6 text-center py-3 bg-[#FFD700] border-2 border-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition-all duration-300 ease-in-out rounded-xl"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Entrar na Lista de Acesso Antecipado
            </a>
          </div>
        </div>
      </div>

      {/* Seção 2: Bloco de Identificação */}
      <section className="max-w-5xl mx-auto mt-20 bg-[#11182d] border border-[#FFD700]/25 rounded-2xl p-8 md:p-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Menos planilhas espalhadas, mais controle
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Gerenciar sua empresa não precisa exigir um sistema complicado e
            caro
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Muitos negócios crescem usando dezenas de planilhas diferentes ou
            contratam ERPs cheios de telas que ninguém na equipe consegue usar.
            O <strong className="text-[#FFD700]">Alpha Gestão</strong> nasce
            para entregar exatamente o essencial da gestão administrativa e
            financeira com interface limpa, rápida e acessível de qualquer
            lugar.
          </p>
        </div>
      </section>

      {/* Seção 3: Grade de Cards Clicáveis */}
      <section className="max-w-6xl mx-auto mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-3">
            Módulos Previstos no Alpha Gestão
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Clique em cada módulo abaixo para conhecer os recursos que estão
            sendo estruturados para simplificar a gestão do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FUNCIONALIDADES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFuncionalidadeAtiva(item)}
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
      </section>

      {/* Modal de Detalhes ao Clicar no Card */}
      {funcionalidadeAtiva && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setFuncionalidadeAtiva(null)}
        >
          <div
            className="bg-[#0f1629] border-2 border-[#FFD700] rounded-2xl max-w-lg w-full p-8 text-left relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFuncionalidadeAtiva(null)}
              aria-label="Fechar detalhes"
              className="absolute top-4 right-4 text-gray-400 hover:text-[#FFD700] text-2xl leading-none cursor-pointer"
            >
              ×
            </button>

            <div className="flex items-center gap-3 text-[#FFD700] mb-4">
              {funcionalidadeAtiva.icone}
              <h3 className="text-2xl font-bold text-white">
                {funcionalidadeAtiva.titulo}
              </h3>
            </div>

            <p className="text-gray-300 leading-relaxed mb-5">
              {funcionalidadeAtiva.descricaoCompleta}
            </p>

            <div className="bg-[#0a0f1e] border border-[#FFD700]/30 rounded-xl p-4 mb-6">
              <p className="text-sm text-[#FFD700] font-semibold mb-1">
                Na prática para sua empresa:
              </p>
              <p className="text-sm text-gray-300">
                {funcionalidadeAtiva.beneficioPratico}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center py-3 bg-[#FFD700] text-[#0a0f1e] font-bold rounded-xl hover:brightness-110 transition"
              >
                Tenho interesse nesse módulo
              </a>
              <button
                type="button"
                onClick={() => setFuncionalidadeAtiva(null)}
                className="px-5 py-3 border border-gray-600 text-gray-300 rounded-xl hover:border-white hover:text-white transition cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        className="border-t border-[#FFD700]/10 bg-[#0a0f1e] pt-24 pb-10 px-6 mt-24"
        id="contact"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Coluna 1: Branding com o Leão */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/Logo-TechLion.png"
                alt="TechLion Logo"
                className="w-12 h-12"
              />
              <span className="text-2xl font-bold text-white tracking-tight">
                TechLion
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Elevando negócios através de tecnologia de ponta, infraestrutura
              robusta e soluções digitais inteligentes.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h4 className="text-[#FFD700] font-bold mb-6 uppercase tracking-wider text-sm">
              Navegação
            </h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a
                  href="#projetos"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  Projetos
                </a>
              </li>
              <li>
                <a
                  href="#tecnologia"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  Infraestrutura
                </a>
              </li>
              <li>
                <a
                  href="#metodologia"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  Metodologia
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div>
            <h4 className="text-[#FFD700] font-bold mb-6 uppercase tracking-wider text-sm">
              Contato
            </h4>
            <ul className="space-y-4 text-gray-400">
              <li>Curitiba PR, BR</li>
              <li>
                <a
                  href="mailto:contato@techlion.com.br"
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-white hover:text-[#FFD700] transition-colors"
                >
                  contato@techlion.com.br
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="list-none text-white hover:text-[#FFD700] underline underline-offset-4"
                >
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}