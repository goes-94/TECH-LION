"use client";

import { useState } from "react";
// Caso queira reativar o componente de copyright depois, mantenha a linha abaixo:
// import Copyright from "@/components/copyright";

interface FuncionalidadeDelivery {
  id: string;
  titulo: string;
  descricaoCompleta: string;
  beneficioPratico: string;
  icone: React.ReactNode;
}

type CicloCobranca = "anual" | "semestral" | "mensal";

interface PlanoPreco {
  id: string;
  porteLoja: string;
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
    id: "iniciante",
    porteLoja: "1 Unidade • Até 300 pedidos/mês",
    mensal: {
      valorMes: "61,49",
    },
    semestral: {
      valorMes: "52,25",
      valorOriginalMes: "61,49",
      valorTotal: "313,50",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "43,01",
      valorOriginalMes: "61,49",
      valorTotal: "516,12",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "crescimento",
    porteLoja: "1 Unidade • Até 1.000 pedidos/mês",
    mensal: {
      valorMes: "84,59",
    },
    semestral: {
      valorMes: "71,89",
      valorOriginalMes: "84,59",
      valorTotal: "431,34",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "59,18",
      valorOriginalMes: "84,59",
      valorTotal: "710,16",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "pro-ilimitado",
    porteLoja: "1 a 2 Unidades • Pedidos Ilimitados",
    destaque: true,
    mensal: {
      valorMes: "126,67",
    },
    semestral: {
      valorMes: "107,64",
      valorOriginalMes: "126,67",
      valorTotal: "645,84",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "88,66",
      valorOriginalMes: "126,67",
      valorTotal: "1.063,92",
      descontoBadge: "30% OFF",
    },
  },
  {
    id: "multi-loja",
    porteLoja: "3+ Unidades • Multi-Loja Ilimitado",
    mensal: {
      valorMes: "169,29",
    },
    semestral: {
      valorMes: "143,88",
      valorOriginalMes: "169,29",
      valorTotal: "863,28",
      descontoBadge: "15% OFF",
    },
    anual: {
      valorMes: "118,47",
      valorOriginalMes: "169,29",
      valorTotal: "1.421,64",
      descontoBadge: "30% OFF",
    },
  },
];

const FUNCIONALIDADES: FuncionalidadeDelivery[] = [
  {
    id: "link-proprio",
    titulo: "Link Próprio da Sua Loja",
    descricaoCompleta:
      "Tenha um endereço exclusivo para sua pizzaria ou lanchonete divulgar na bio do Instagram, no status e nas respostas automáticas do WhatsApp — sem dividir atenção com concorrentes na mesma tela.",
    beneficioPratico:
      "O cliente entra direto no seu cardápio, monta o pedido e envia sem precisar ficar esperando você responder preço ou sabor por mensagem.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    id: "zero-comissao",
    titulo: "Zero Comissão por Pedido",
    descricaoCompleta:
      "Diferente de aplicativos de delivery que cobram taxas altas a cada venda realizada, no Rota do Pedido você paga apenas uma assinatura mensal fixa e fica com 100% do valor dos seus pedidos.",
    beneficioPratico:
      "Bastam poucos pedidos diretos no mês para a economia nas taxas pagar toda a mensalidade do sistema e sobrar mais lucro no seu caixa.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 2.5 5 2 5 4.5a2.5 2.5 0 0 1-5 0M12 6.5v11" />
      </svg>
    ),
  },
  {
    id: "painel-tempo-real",
    titulo: "Painel de Pedidos em Tempo Real",
    descricaoCompleta:
      "Assim que o cliente finaliza o pedido no cardápio digital, ele aparece organizado no painel da cozinha/balcão com itens, observações, endereço e forma de pagamento.",
    beneficioPratico:
      "Acaba com anotação perdida no papel, pedido esquecido no meio de várias conversas do WhatsApp e erro na hora de montar a pizza ou o lanche.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 17v4M7 10l3 3 7-7" />
      </svg>
    ),
  },
  {
    id: "cardapio-personalizavel",
    titulo: "Cardápio Fácil de Atualizar",
    descricaoCompleta:
      "Edite sabores, ingredientes, fotos, preços, bebidas e descrições diretamente pelo painel administrativo sempre que precisar, com atualização imediata na vitrine.",
    beneficioPratico:
      "Mudou o preço de um ingrediente ou lançou uma promoção do dia? Você mesmo altera em segundos pelo celular ou computador.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M4 6h16M4 12h16M4 18h10" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
  {
    id: "area-entrega",
    titulo: "Mapa e Área de Atendimento",
    descricaoCompleta:
      "Exiba o endereço da sua unidade com mapa integrado e informações claras de funcionamento e contato para passar segurança ao cliente da região.",
    beneficioPratico:
      "O cliente confirma rapidamente se vocês atendem o bairro dele e encontra todos os canais oficiais da loja em um só lugar.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    ),
  },
  {
    id: "pedido-whatsapp-integrado",
    titulo: "Integração Direta com WhatsApp",
    descricaoCompleta:
      "Além do carrinho completo, o cliente conta com atalho rápido para falar com a loja ou enviar o pedido estruturado direto no WhatsApp da unidade.",
    beneficioPratico:
      "Une a agilidade do cardápio digital com a proximidade do atendimento no WhatsApp que o cliente brasileiro já confia.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    id: "multi-unidade",
    titulo: "Estrutura Multi-Unidade",
    descricaoCompleta:
      "Cada pizzaria ou filial possui sua própria identidade, cardápio, produtos, horários e painel isolado com login protegido.",
    beneficioPratico:
      "Ideal tanto para quem tem uma loja de bairro quanto para quem opera mais de um ponto de entrega e quer cada unidade organizada.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    id: "implantacao-assistida",
    titulo: "Implantação Assistida",
    descricaoCompleta:
      "Ajudamos você a deixar a unidade configurada com seus sabores, bebidas, preços e dados de contato para colocar seu link no ar sem dor de cabeça técnica.",
    beneficioPratico:
      "Você não perde tempo montando tudo sozinho no meio da correria da cozinha: entregamos sua loja pronta para vender.",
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

export default function BetaPage() {
  const [funcionalidadeAtiva, setFuncionalidadeAtiva] =
    useState<FuncionalidadeDelivery | null>(null);
  const [cicloSelecionado, setCicloSelecionado] =
    useState<CicloCobranca>("anual");

  const whatsappUrl =
    "https://wa.me/5541995948068?text=Ol%C3%A1,%20gostaria%20de%20conhecer%20melhor%20o%20sistema%20ROTA%20DO%20PEDIDO%20para%20minha%20pizzaria%2Flanchonete.";

  const gerarWhatsappPlano = (plano: PlanoPreco) => {
    const labelCiclo =
      cicloSelecionado === "anual"
        ? `Anual (R$ ${plano.anual.valorMes}/mês)`
        : cicloSelecionado === "semestral"
        ? `Semestral (R$ ${plano.semestral.valorMes}/mês)`
        : `Mensal (R$ ${plano.mensal.valorMes}/mês)`;

    const mensagem = `Olá, gostaria de assinar o ROTA DO PEDIDO no plano ${plano.porteLoja} - Ciclo ${labelCiclo}.`;
    return `https://wa.me/5541995948068?text=${encodeURIComponent(mensagem)}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-6 md:p-10">
      {/* Seção 1: Apresentação Principal do Produto */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 pt-4">
        {/* Lado Esquerdo: Imagem */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/comercial-img-pizzaria.webp"
            alt="Sistema Rota do Pedido para Pizzarias e Lanchonetes"
            width={600}
            height={600}
            className="rounded-2xl shadow-xl border-2 border-[#FFD700] hover:scale-105 transition-transform duration-300 object-cover"
          />
        </div>

        {/* Lado Direito: Proposta Direta para o Dono de Pizzaria / Lanchonete */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Plataforma SaaS para Pizzarias e Lanchonetes
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700] mb-1">
            ROTA DO PEDIDO
          </h1>

          <p className="text-lg text-gray-200 font-medium leading-relaxed">
            Seu canal próprio de delivery para receber pedidos organizados em
            tempo real, agilizar o balcão e parar de deixar sua margem nas taxas
            de aplicativos.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Mais lucro em cada venda:</strong>{" "}
            Receba pedidos pelo link exclusivo da sua loja sem pagar comissão
            por pedido realizado.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">
              Sexta-feira sem sufoco no WhatsApp:
            </strong>{" "}
            O cliente escolhe sabores, bebidas e envia o pedido pronto direto
            para o seu painel.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">
              Simples de operar no dia a dia:
            </strong>{" "}
            Atualize preços, cardápio e acompanhe os pedidos em tempo real de
            qualquer celular ou computador.
          </p>

          <div className="flex flex-col gap-3 mt-4">
            <a
              className="px-6 text-center py-3 border-2 border-[#FFD700] text-[#FFD700] font-semibold hover:bg-[#FFD700] hover:text-[#0a0f1e] transition-all duration-300 ease-in-out rounded-xl"
              href="https://pizzas-e-sabores-saas-4vkq.vercel.app/?empresa=pizzas-i-sabores"
              target="_blank"
              rel="noreferrer"
            >
              Ver Unidade Exemplo ao Vivo
            </a>

            <a
              className="px-6 text-center py-3 bg-[#FFD700] border-2 border-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition-all duration-300 ease-in-out rounded-xl"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Quero implantar no meu delivery
            </a>
          </div>
        </div>
      </div>

      {/* Seção 2: Bloco de Identificação (Por que é a solução que a pizzaria precisa) */}
      <section className="max-w-5xl mx-auto mt-20 bg-[#11182d] border border-[#FFD700]/25 rounded-2xl p-8 md:p-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Pensado para a correria da cozinha e do balcão
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Pare de escolher entre pagar comissão alta ou perder pedido na fila
            do WhatsApp
          </h2>
          <p className="text-gray-300 leading-relaxed">
            No horário de pico, responder um por um no chat atrasa o
            atendimento e faz o cliente desistir — enquanto depender só de
            marketplaces corrói a margem do seu negócio. Com o{" "}
            <strong className="text-[#FFD700]">Rota do Pedido</strong>, você
            entrega uma experiência rápida para o cliente pedir sozinho pelo
            celular e acompanha cada pedido entrando organizado no seu painel em
            tempo real, com assinatura fixa que cabe no bolso.
          </p>
        </div>
      </section>

      {/* Seção 3: Grade de Cards Clicáveis */}
      <section className="max-w-6xl mx-auto mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-3">
            Funcionalidades do Rota do Pedido
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Clique em cada recurso abaixo para ver como o sistema ajuda sua
            pizzaria ou lanchonete a vender mais e atender melhor.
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
            Assinatura fixa • Zero comissão sobre suas vendas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mt-2 mb-3">
            PREÇOS
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Escolha o plano ideal para o volume da sua pizzaria ou lanchonete.
            Todos os planos incluem cardápio digital completo, painel em tempo
            real e suporte na implantação.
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
                    {plano.porteLoja}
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
                Na prática para o seu delivery:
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
                Quero no meu delivery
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