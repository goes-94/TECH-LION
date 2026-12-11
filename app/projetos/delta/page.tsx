"use client";

import { useState } from "react";
// Caso queira reativar o componente de copyright depois, mantenha a linha abaixo:
// import Copyright from "@/components/copyright";

interface FuncionalidadeBarbearia {
  id: string;
  titulo: string;
  descricaoCompleta: string;
  beneficioPratico: string;
  icone: React.ReactNode;
}

type CicloCobranca = "anual" | "semestral" | "mensal";

interface PlanoPreco {
  id: string;
  profissionais: string;
  destaque?: boolean;
  mensal: {
    valorMes: string;
  };
  semestral: {
    valorMes: string;
    valorOriginalMes: string;
    valorTotal: string;
    descontoBadge: string;
  };
  anual: {
    valorMes: string;
    valorOriginalMes: string;
    valorTotal: string;
    descontoBadge: string;
  };
}

const PLANOS_PRECO: PlanoPreco[] = [
  {
    id: "1-profissional",
    profissionais: "1 Profissional",
    mensal: {
      valorMes: "55,90",
    },
    semestral: {
      valorMes: "47,50",
      valorOriginalMes: "55,90",
      valorTotal: "285,00",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "39,10",
      valorOriginalMes: "55,90",
      valorTotal: "469,20",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "2-a-5-profissionais",
    profissionais: "2 a 5 Profissionais",
    mensal: {
      valorMes: "76,90",
    },
    semestral: {
      valorMes: "65,35",
      valorOriginalMes: "76,90",
      valorTotal: "392,10",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "53,80",
      valorOriginalMes: "76,90",
      valorTotal: "645,60",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "6-a-15-profissionais",
    profissionais: "6 a 15 Profissionais",
    destaque: true,
    mensal: {
      valorMes: "115,15",
    },
    semestral: {
      valorMes: "97,85",
      valorOriginalMes: "115,15",
      valorTotal: "587,10",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "80,60",
      valorOriginalMes: "115,15",
      valorTotal: "967,20",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "mais-de-15-profissionais",
    profissionais: "+15 Profissionais",
    mensal: {
      valorMes: "153,90",
    },
    semestral: {
      valorMes: "130,80",
      valorOriginalMes: "153,90",
      valorTotal: "784,80",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "107,70",
      valorOriginalMes: "153,90",
      valorTotal: "1.292,40",
      descontoBadge: "30% OFF",
    },
  },
];

const FUNCIONALIDADES: FuncionalidadeBarbearia[] = [
  {
    id: "agendamento-24h",
    titulo: "Agendamento Online 24h",
    descricaoCompleta:
      "Seu cliente acessa o link exclusivo da barbearia, escolhe o serviço, seleciona o barbeiro de preferência e reserva o horário disponível sozinho pelo celular — mesmo de madrugada ou aos domingos.",
    beneficioPratico:
      "Você para de interromper o corte na cadeira para responder 'tem horário hoje?' no WhatsApp e não perde clientes por demora no atendimento.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "agenda-inteligente",
    titulo: "Agenda Inteligente",
    descricaoCompleta:
      "Sincronização em tempo real entre o painel da barbearia e o portal do cliente. Assim que um horário é reservado, ele fica indisponível automaticamente para outros clientes.",
    beneficioPratico:
      "Acaba com horários duplicados, confusão no balcão e furos na agenda ao longo do dia.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    id: "gestao-equipe",
    titulo: "Equipe e Profissionais",
    descricaoCompleta:
      "Cadastre cada barbeiro da casa, organize os horários de atendimento de cada profissional e acompanhe individualmente a agenda e os serviços realizados.",
    beneficioPratico:
      "Funciona perfeitamente tanto para quem atende sozinho quanto para barbearias com várias cadeiras.",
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
    id: "catalogo-servicos",
    titulo: "Catálogo de Serviços e Combos",
    descricaoCompleta:
      "Apresente cortes, barba, sobrancelha, acabamentos e combos com preços atualizados e duração estimada, tudo organizado de forma visual para o cliente.",
    beneficioPratico:
      "Facilita a venda de serviços combinados (ex.: Corte + Barba) e aumenta o valor médio de cada atendimento.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
      </svg>
    ),
  },
  {
    id: "relatorios-financeiros",
    titulo: "Visão Financeira e Relatórios",
    descricaoCompleta:
      "Acompanhe o volume de atendimentos concluídos, os serviços mais procurados e o faturamento gerado pela barbearia em um painel limpo e fácil de ler.",
    beneficioPratico:
      "Você sai do caderninho e passa a enxergar os números reais do seu negócio para crescer com segurança.",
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
    id: "painel-seguro",
    titulo: "Painel Administrativo Seguro",
    descricaoCompleta:
      "Acesso protegido por login para o gestor controlar agenda, equipe, serviços e configurações da barbearia de qualquer lugar com total privacidade.",
    beneficioPratico:
      "Mesmo quando estiver fora da loja, você acompanha pelo celular como está o movimento do dia em tempo real.",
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
    id: "acesso-mobile",
    titulo: "Pronto para Celular e PC",
    descricaoCompleta:
      "Layout rápido e responsivo que funciona direto no navegador e pode ser instalado como atalho na tela inicial do celular, sem precisar baixar nada nas lojas.",
    beneficioPratico:
      "Zero atrito para o seu cliente agendar e agilidade total para você gerenciar a barbearia do próprio smartphone.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    id: "implantacao-assistida",
    titulo: "Implantação Assistida",
    descricaoCompleta:
      "Configuramos junto com você os serviços, valores, profissionais e horários iniciais da sua barbearia para que o sistema já entre no ar pronto para receber clientes.",
    beneficioPratico:
      "Você não perde tempo quebrando a cabeça com configuração técnica: começa a usar no mesmo dia.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

export default function DeltaPage() {
  const [funcionalidadeAtiva, setFuncionalidadeAtiva] =
    useState<FuncionalidadeBarbearia | null>(null);
  const [cicloSelecionado, setCicloSelecionado] =
    useState<CicloCobranca>("anual");

  const whatsappUrl =
    "https://wa.me/5541995948068?text=Ol%C3%A1,%20gostaria%20de%20conhecer%20melhor%20o%20sistema%20AGENDA%20VIVA%20para%20minha%20barbearia.";

  const gerarWhatsappPlano = (plano: PlanoPreco) => {
    const labelCiclo =
      cicloSelecionado === "anual"
        ? `Anual (R$ ${plano.anual.valorMes}/mês)`
        : cicloSelecionado === "semestral"
        ? `Semestral (R$ ${plano.semestral.valorMes}/mês)`
        : `Mensal (R$ ${plano.mensal.valorMes}/mês)`;

    const mensagem = `Olá, gostaria de assinar o AGENDA VIVA no plano ${plano.profissionais} - Ciclo ${labelCiclo}.`;
    return `https://wa.me/5541995948068?text=${encodeURIComponent(mensagem)}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-6 md:p-10">
      {/* Seção 1: Apresentação Principal do Produto */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 pt-4">
        {/* Lado Esquerdo: Imagem */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/app-mobile.jpg"
            alt="Aplicativo Agenda Viva para Barbearias"
            width={600}
            height={500}
            className="rounded-2xl shadow-xl border-2 border-[#FFD700] hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Lado Direito: Proposta Direta para o Dono de Barbearia */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Plataforma SaaS para Barbearias
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700] mb-1">
            AGENDA VIVA
          </h1>

          <p className="text-lg text-gray-200 font-medium leading-relaxed">
            A solução completa para organizar sua agenda, profissionalizar o
            atendimento e manter suas cadeiras cheias sem depender de mensagens
            soltas no WhatsApp.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">
              Mais tempo cortando, menos tempo no celular:
            </strong>{" "}
            Seu cliente agenda sozinho 24h por dia pelo link exclusivo da sua
            barbearia.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Controle real da operação:</strong>{" "}
            Acompanhe horários marcados, barbeiros, serviços e faturamento em
            tempo real de qualquer lugar.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Experiência de alto nível:</strong>{" "}
            Um portal moderno e rápido que valoriza a marca da sua barbearia e
            faz o cliente voltar sempre.
          </p>

          <div className="flex flex-col gap-3 mt-4">
            <a
              className="px-6 text-center py-3 border-2 border-[#FFD700] text-[#FFD700] font-semibold hover:bg-[#FFD700] hover:text-[#0a0f1e] transition-all duration-300 ease-in-out rounded-xl"
              href="https://projetodelta-flame.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Pré-Visualização ao Vivo
            </a>

            <a
              className="px-6 text-center py-3 bg-[#FFD700] border-2 border-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition-all duration-300 ease-in-out rounded-xl"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar Via WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Seção 2: Bloco de Identificação (Por que é a solução que a barbearia precisa) */}
      <section className="max-w-5xl mx-auto mt-20 bg-[#11182d] border border-[#FFD700]/25 rounded-2xl p-8 md:p-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Feito para a realidade do balcão e da cadeira
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Chega de perder clientes por demora para responder ou caderno
            bagunçado
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Quem toca uma barbearia sabe: na hora em que a cadeira está cheia,
            parar para olhar agenda ou responder WhatsApp quebra o ritmo do
            trabalho — e quando você responde horas depois, o cliente já cortou
            em outro lugar. O{" "}
            <strong className="text-[#FFD700]">Agenda Viva</strong> coloca sua
            barbearia no piloto automático de agendamento, dando autonomia para
            o cliente marcar e controle total para você gerenciar sua equipe e
            seus ganhos.
          </p>
        </div>
      </section>

      {/* Seção 3: Grade de Cards Clicáveis (Estilo AppBarber no tema Tech Lion) */}
      <section className="max-w-6xl mx-auto mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-3">
            Funcionalidades do Agenda Viva
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Clique em cada recurso abaixo para ver na prática como o sistema
            facilita a rotina da sua barbearia.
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

      {/* Seção 4: Tabela de Preços Comparativa */}
      <section className="max-w-6xl mx-auto mt-24" id="precos">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Planos transparentes que cabem no seu caixa
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mt-2 mb-3">
            PREÇOS
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Escolha o plano ideal de acordo com o tamanho da sua equipe. Todos
            os planos incluem todas as funcionalidades e suporte na implantação.
          </p>
        </div>

        {/* Seletor de Ciclo (Anual / Semestral / Mensal) */}
        <div className="flex justify-center mb-14">
          <div className="inline-grid grid-cols-3 bg-[#11182d] border border-[#FFD700]/30 rounded-xl overflow-hidden shadow-lg w-full max-w-xl">
            <button
              type="button"
              onClick={() => setCicloSelecionado("anual")}
              className={`py-3.5 px-3 text-center transition-all cursor-pointer ${
                cicloSelecionado === "anual"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                ANUAL
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  cicloSelecionado === "anual"
                    ? "text-[#0a0f1e]/90 font-semibold"
                    : "text-[#FFD700]"
                }`}
              >
                30% DE DESCONTO
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCicloSelecionado("semestral")}
              className={`py-3.5 px-3 text-center border-x border-[#FFD700]/20 transition-all cursor-pointer ${
                cicloSelecionado === "semestral"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                SEMESTRAL
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  cicloSelecionado === "semestral"
                    ? "text-[#0a0f1e]/90 font-semibold"
                    : "text-[#FFD700]"
                }`}
              >
                15% DE DESCONTO
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCicloSelecionado("mensal")}
              className={`py-3.5 px-3 flex flex-col items-center justify-center transition-all cursor-pointer ${
                cicloSelecionado === "mensal"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                MENSAL
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  cicloSelecionado === "mensal"
                    ? "text-[#0a0f1e]/80 font-semibold"
                    : "text-gray-400"
                }`}
              >
                SEM FIDELIDADE
              </span>
            </button>
          </div>
        </div>

        {/* Grade de 4 Planos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANOS_PRECO.map((plano) => {
            const dadosCiclo =
              cicloSelecionado === "anual"
                ? plano.anual
                : cicloSelecionado === "semestral"
                ? plano.semestral
                : null;

            const valorAtual =
              cicloSelecionado === "anual"
                ? plano.anual.valorMes
                : cicloSelecionado === "semestral"
                ? plano.semestral.valorMes
                : plano.mensal.valorMes;

            return (
              <div
                key={plano.id}
                className={`relative bg-[#11182d] rounded-2xl p-7 flex flex-col justify-between text-center transition-all duration-300 hover:-translate-y-1 shadow-xl ${
                  plano.destaque
                    ? "border-2 border-[#FFD700] lg:scale-105 z-10"
                    : "border border-[#FFD700]/25 hover:border-[#FFD700]"
                }`}
              >
                {/* Faixa de Desconto no Canto Superior Direito (nos ciclos Anual e Semestral) */}
                {dadosCiclo && (
                  <div className="absolute -top-3 right-4 bg-[#FFD700] text-[#0a0f1e] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                    {dadosCiclo.descontoBadge}
                  </div>
                )}

                {plano.destaque && (
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFD700] mb-1">
                    Mais Escolhido
                  </span>
                )}

                <div>
                  <h3 className="text-base font-semibold text-gray-200 mt-2 mb-5">
                    {plano.profissionais}
                  </h3>

                  {/* Preço Principal */}
                  <div className="flex items-baseline justify-center gap-1 text-white">
                    <span className="text-base text-gray-400">R$</span>
                    <span className="text-4xl font-extrabold text-[#FFD700]">
                      {valorAtual}
                    </span>
                    <span className="text-sm text-gray-400">/mês</span>
                  </div>

                  {/* Preço Riscado + Valor Total (nos ciclos Anual e Semestral) */}
                  {dadosCiclo ? (
                    <div className="mt-2 space-y-3">
                      <p className="text-sm text-gray-400 line-through">
                        R$ {dadosCiclo.valorOriginalMes}/mês
                      </p>
                      <p className="text-xs text-gray-300 pt-2 border-t border-[#FFD700]/15">
                        Valor Total: R$ {dadosCiclo.valorTotal}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2 space-y-3">
                      <p className="text-xs text-gray-400">
                        Cobrança mensal recorrente
                      </p>
                      <p className="text-xs text-gray-300 pt-2 border-t border-[#FFD700]/15">
                        Cancele quando quiser
                      </p>
                    </div>
                  )}
                </div>

                {/* Botão de Ação */}
                <div className="mt-7">
                  <a
                    href={gerarWhatsappPlano(plano)}
                    target="_blank"
                    rel="noreferrer"
                    className={`block w-full py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      plano.destaque
                        ? "bg-[#FFD700] text-[#0a0f1e] hover:brightness-110"
                        : "border-2 border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#0a0f1e]"
                    }`}
                  >
                    {cicloSelecionado === "anual"
                      ? "Em até 12x s/ juros no cartão"
                      : cicloSelecionado === "semestral"
                      ? "Em até 6x s/ juros no cartão"
                      : "Assinar Plano Mensal"}
                  </a>
                </div>
              </div>
            );
          })}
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
                Como isso ajuda na sua barbearia:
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
                Quero na minha barbearia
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