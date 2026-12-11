"use client";

import { useState } from "react";
// Caso queira reativar o componente de copyright depois, mantenha a linha abaixo:
// import Copyright from "@/components/copyright";

interface FuncionalidadeLanding {
  id: string;
  titulo: string;
  descricaoCompleta: string;
  beneficioPratico: string;
  icone: React.ReactNode;
}

type ModalidadeCobranca = "avista" | "parcelado" | "recorrencia";

interface PlanoProjeto {
  id: string;
  nomeEscopo: string;
  subtitulo: string;
  destaque?: boolean;
  avista: {
    valorDestaque: string;
    valorOriginal: string;
    observacao: string;
    badge: string;
  };
  parcelado: {
    valorDestaque: string;
    valorOriginal: string;
    observacao: string;
    badge: string;
  };
  recorrencia: {
    valorDestaque: string;
    valorOriginal: string;
    observacao: string;
    badge: string;
  };
}

interface ComparativoItem {
  aspecto: string;
  generico: string;
  especializado: string;
}

const COMPARATIVO_SITES: ComparativoItem[] = [
  {
    aspecto: "Foco da estrutura",
    generico: "Layout pronto com textos genéricos apenas para 'ter algo no ar'",
    especializado:
      "Seções pensadas para guiar o visitante até o WhatsApp ou orçamento",
  },
  {
    aspecto: "Adaptação ao negócio",
    generico: "Adaptação superficial de cores e logo em cima de modelo padrão",
    especializado:
      "Linguagem, oferta e jornada alinhadas ao público e ao nicho da empresa",
  },
  {
    aspecto: "Experiência no celular",
    generico: "Pode quebrar espaçamentos, botões ou imagens em telas menores",
    especializado:
      "Pensado para leitura rápida no celular e clique fácil no atendimento",
  },
  {
    aspecto: "Performance e publicação",
    generico: "Risco de imagens pesadas, links soltos ou configuração incompleta",
    especializado:
      "Carregamento leve, SSL ativo, domínio configurado e entrega acompanhada",
  },
];

const PLANOS_PROJETO: PlanoProjeto[] = [
  {
    id: "lp-essencial",
    nomeEscopo: "Landing Page Essencial • 1 Página",
    subtitulo: "Porta de entrada rápida para bio do Instagram e WhatsApp",
    avista: {
      valorDestaque: "486,00",
      valorOriginal: "540,00",
      observacao: "Pagamento único à vista • 10% OFF",
      badge: "10% OFF",
    },
    parcelado: {
      valorDestaque: "45,00",
      valorOriginal: "540,00",
      observacao: "12x sem juros (ou 6x de R$ 90,00)",
      badge: "12X S/ JUROS",
    },
    recorrencia: {
      valorDestaque: "79,00",
      valorOriginal: "540,00",
      observacao: "Projeto R$ 540 + R$ 79/mês (ajustes e suporte)",
      badge: "COM SUPORTE",
    },
  },
  {
    id: "lp-conversao",
    nomeEscopo: "Landing Page Conversão • Tráfego Pago",
    subtitulo: "Estrutura focada em capturar leads, cliques e clientes",
    destaque: true,
    avista: {
      valorDestaque: "801,00",
      valorOriginal: "890,00",
      observacao: "Pagamento único à vista • 10% OFF",
      badge: "10% OFF",
    },
    parcelado: {
      valorDestaque: "74,17",
      valorOriginal: "890,00",
      observacao: "12x sem juros (ou 6x de R$ 148,33)",
      badge: "12X S/ JUROS",
    },
    recorrencia: {
      valorDestaque: "99,00",
      valorOriginal: "890,00",
      observacao: "Projeto R$ 890 + R$ 99/mês (otimizações e suporte)",
      badge: "COM SUPORTE",
    },
  },
  {
    id: "site-institucional",
    nomeEscopo: "Site Institucional • Até 5 Páginas",
    subtitulo: "Presença completa com Home, Sobre, Serviços e Contato",
    avista: {
      valorDestaque: "1.341,00",
      valorOriginal: "1.490,00",
      observacao: "Pagamento único à vista • 10% OFF",
      badge: "10% OFF",
    },
    parcelado: {
      valorDestaque: "124,17",
      valorOriginal: "1.490,00",
      observacao: "12x sem juros (ou 6x de R$ 248,33)",
      badge: "12X S/ JUROS",
    },
    recorrencia: {
      valorDestaque: "129,00",
      valorOriginal: "1.490,00",
      observacao: "Projeto R$ 1.490 + R$ 129/mês (manutenção e alterações)",
      badge: "COM SUPORTE",
    },
  },
  {
    id: "site-sob-medida",
    nomeEscopo: "Projeto Sob Medida • Catálogo / Especial",
    subtitulo: "Seções personalizadas, catálogo amplo e demandas específicas",
    avista: {
      valorDestaque: "2.061,00",
      valorOriginal: "2.290,00",
      observacao: "Pagamento único à vista • 10% OFF",
      badge: "10% OFF",
    },
    parcelado: {
      valorDestaque: "190,83",
      valorOriginal: "2.290,00",
      observacao: "12x sem juros (ou 6x de R$ 381,67)",
      badge: "12X S/ JUROS",
    },
    recorrencia: {
      valorDestaque: "169,00",
      valorOriginal: "2.290,00",
      observacao: "Projeto R$ 2.290 + R$ 169/mês (evolução contínua e suporte)",
      badge: "COM SUPORTE",
    },
  },
];

const FUNCIONALIDADES: FuncionalidadeLanding[] = [
  {
    id: "foco-conversao",
    titulo: "Estrutura Focada em Conversão",
    descricaoCompleta:
      "Cada seção da página é planejada estrategicamente — da chamada principal aos botões de ação — para guiar o visitante até o contato no WhatsApp ou solicitação de orçamento sem distrações.",
    beneficioPratico:
      "Você para de mandar curiosos para um perfil bagunçado e passa a conduzir o cliente direto para o fechamento.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    id: "autoridade-marca",
    titulo: "Posicionamento de Autoridade",
    descricaoCompleta:
      "Design moderno, alinhado às cores e à identidade visual da sua empresa, apresentando seus diferenciais, estrutura e provas reais de qualidade com clareza.",
    beneficioPratico:
      "Quando o cliente pesquisa seu negócio antes de comprar, encontra uma vitrine profissional que transmite confiança imediata.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: "mobile-first",
    titulo: "100% Adaptada para Celular",
    descricaoCompleta:
      "Layout construído com foco total em smartphones, onde acontece a maior parte dos acessos vindos de anúncios no Instagram, Facebook e Google.",
    beneficioPratico:
      "Textos legíveis, imagens leves e botões no alcance do polegar para o cliente clicar e chamar sem esforço.",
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
    id: "velocidade-carregamento",
    titulo: "Carregamento Ultrarrápido",
    descricaoCompleta:
      "Desenvolvida com tecnologias modernas e imagens otimizadas em WebP para abrir em poucos segundos mesmo em conexões móveis 4G.",
    beneficioPratico:
      "Evita que o visitante feche a página antes de carregar e reduz o desperdício de verba em tráfego pago.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    id: "integracao-whatsapp",
    titulo: "Botões Diretos para WhatsApp",
    descricaoCompleta:
      "Chamadas estratégicas ao longo da página e botão flutuante com mensagem pré-preenchida para iniciar o atendimento comercial com um único toque.",
    beneficioPratico:
      "Você já recebe o lead no WhatsApp sabendo exatamente de qual página ou oferta ele veio.",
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
    id: "pronta-anuncios",
    titulo: "Pronta para Tráfego Pago e SEO",
    descricaoCompleta:
      "Estrutura limpa, títulos bem hierarquizados e metadados configurados para rodar campanhas no Meta Ads, Google Ads e aparecer melhor nas buscas locais.",
    beneficioPratico:
      "Sua empresa ganha uma base sólida para anunciar e atrair clientes qualificados todos os dias.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M3 3v18h18" />
        <path d="M7 15l4-4 4 4 5-6" />
      </svg>
    ),
  },
  {
    id: "dominio-ssl",
    titulo: "Domínio Próprio e Segurança SSL",
    descricaoCompleta:
      "Publicação configurada no endereço oficial da sua marca (.com.br ou .com) com certificado de segurança ativo (cadeado HTTPS) e hospedagem de alta disponibilidade.",
    beneficioPratico:
      "Seu site fica online 24h por dia com estabilidade e endereço profissional para cartões, bio e anúncios.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "entrega-sob-medida",
    titulo: "Criação Sob Medida para Seu Nicho",
    descricaoCompleta:
      "Adaptamos textos, fotos, catálogo de serviços ou produtos e identidade visual de acordo com o segmento do seu negócio — de restaurantes a clínicas e prestadores de serviço.",
    beneficioPratico:
      "Você não recebe um modelo engessado: entregamos uma página pensada para convencer o seu público específico.",
    icone: (
      <svg
        className="w-11 h-11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
];

export default function GammaPage() {
  const [funcionalidadeAtiva, setFuncionalidadeAtiva] =
    useState<FuncionalidadeLanding | null>(null);
  const [modalidadeSelecionada, setModalidadeSelecionada] =
    useState<ModalidadeCobranca>("avista");

  const whatsappUrl =
    "https://wa.me/5541995948068?text=Ol%C3%A1,%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20Landing%20Page%20%2F%20Site%20Profissional%20com%20a%20TechLion.";

  const gerarWhatsappPlano = (plano: PlanoProjeto) => {
    const detalhe =
      modalidadeSelecionada === "avista"
        ? `À vista (R$ ${plano.avista.valorDestaque})`
        : modalidadeSelecionada === "parcelado"
        ? `Parcelado 12x (R$ ${plano.parcelado.valorDestaque}/mês)`
        : `Com suporte mensal (${plano.recorrencia.observacao})`;

    const mensagem = `Olá, gostaria de solicitar o projeto ${plano.nomeEscopo} - ${detalhe}.`;
    return `https://wa.me/5541995948068?text=${encodeURIComponent(mensagem)}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-6 md:p-10">
      {/* Seção 1: Apresentação Principal do Produto */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 pt-4">
        {/* Lado Esquerdo: Imagem */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/landing-page.webp"
            alt="Projeto Landing Page Profissional TechLion"
            width={600}
            height={500}
            className="rounded-2xl shadow-xl border-2 border-[#FFD700] hover:scale-105 transition-transform duration-300 object-cover"
          />
        </div>

        {/* Lado Direito: Proposta Direta para o Empresário */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Presença Digital de Alta Conversão
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-[#FFD700] mb-1">
            LANDING PAGE
          </h1>

          <p className="text-lg text-gray-200 font-medium leading-relaxed">
            Transforme cliques em clientes reais com uma página rápida,
            profissional e desenhada para apresentar sua empresa com autoridade
            desde o primeiro segundo.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Primeira impressão que vende:</strong>{" "}
            Mostre seus serviços, diferenciais e provas de qualidade em uma
            estrutura visual que passa confiança imediata.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Feita para converter no celular:</strong>{" "}
            Carregamento leve e botões estratégicos que levam o visitante direto
            para o seu WhatsApp.
          </p>

          <p className="text-gray-400">
            <strong className="text-white">Pronta para escalar suas vendas:</strong>{" "}
            Base ideal para divulgar na bio do Instagram, no Google e em
            campanhas de anúncios sem perder leads.
          </p>

          <div className="flex flex-col gap-3 mt-4">
            <a
              className="px-6 text-center py-3 border-2 border-[#FFD700] text-[#FFD700] font-semibold hover:bg-[#FFD700] hover:text-[#0a0f1e] transition-all duration-300 ease-in-out rounded-xl"
              href="https://landing-restaurante-wgvs.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Ver Demonstração ao Vivo
            </a>

            <a
              className="px-6 text-center py-3 bg-[#FFD700] border-2 border-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition-all duration-300 ease-in-out rounded-xl"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar Minha Landing Page
            </a>
          </div>
        </div>
      </div>

      {/* Seção 2: Bloco de Identificação */}
      <section className="max-w-5xl mx-auto mt-20 bg-[#11182d] border border-[#FFD700]/25 rounded-2xl p-8 md:p-10">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Sua empresa merece mais do que apenas um link solto na bio
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Pare de perder clientes para concorrentes que parecem mais
            profissionais na internet
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Hoje, antes de fechar qualquer serviço ou pedido, o cliente entra no
            seu link para avaliar se a sua empresa passa segurança. Uma{" "}
            <strong className="text-[#FFD700]">Landing Page sob medida</strong>{" "}
            organiza sua oferta, responde às principais dúvidas do visitante e
            facilita o contato imediato — funcionando como um vendedor ativo 24
            horas por dia para o seu negócio.
          </p>
        </div>
      </section>

      {/* Seção 3: Grade de Cards Clicáveis */}
      <section className="max-w-6xl mx-auto mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-3">
            O que entregamos na sua Landing Page
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Clique em cada diferencial abaixo para entender como construímos
            páginas pensadas para gerar resultados reais.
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

      {/* Seção 3.5: Comparativo — Página Genérica vs. Entrega Especializada */}
      <section className="max-w-6xl mx-auto mt-20 bg-[#11182d] border border-[#FFD700]/25 rounded-2xl p-6 md:p-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Por que a aparência sozinha não conta a história toda
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-3">
            Página Genérica vs. Projeto Especializado
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Na tela, dois sites podem parecer parecidos à primeira vista, mas o
            que acontece quando o cliente clica, lê e tenta falar com a sua
            empresa define se o investimento vira venda ou fica só na aparência.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#FFD700]/25 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 text-gray-300 font-bold">Ponto</th>
                <th className="py-3.5 px-4 text-gray-400 font-semibold">
                  Modelo Genérico / Rápido
                </th>
                <th className="py-3.5 px-4 text-[#FFD700] font-bold">
                  Entrega Especializada TechLion
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FFD700]/10 text-sm">
              {COMPARATIVO_SITES.map((row) => (
                <tr key={row.aspecto} className="align-top">
                  <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                    {row.aspecto}
                  </td>
                  <td className="py-4 px-4 text-gray-400">{row.generico}</td>
                  <td className="py-4 px-4 text-gray-200 font-medium">
                    {row.especializado}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Seção 4: Tabela de Preços e Formas de Cobrança */}
      <section className="max-w-6xl mx-auto mt-24" id="precos">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Valores enxutos • Sem mensalidade obrigatória
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFD700] mt-2 mb-3">
            INVESTIMENTO E COBRANÇA
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Condições pensadas para caber no caixa do negócio com clareza: à
            vista com desconto, parcelado sem juros ou com acompanhamento
            mensal opcional.
          </p>
        </div>

        {/* Seletor de Modalidade (À Vista / 12x Sem Juros / Com Suporte Mensal) */}
        <div className="flex justify-center mb-14">
          <div className="inline-grid grid-cols-3 bg-[#11182d] border border-[#FFD700]/30 rounded-xl overflow-hidden shadow-lg w-full max-w-xl">
            <button
              type="button"
              onClick={() => setModalidadeSelecionada("avista")}
              className={`py-3.5 px-3 text-center transition-all cursor-pointer ${
                modalidadeSelecionada === "avista"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                À VISTA
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  modalidadeSelecionada === "avista"
                    ? "text-[#0a0f1e]/90 font-semibold"
                    : "text-[#FFD700]"
                }`}
              >
                10% DE DESCONTO
              </span>
            </button>

            <button
              type="button"
              onClick={() => setModalidadeSelecionada("parcelado")}
              className={`py-3.5 px-3 text-center border-x border-[#FFD700]/20 transition-all cursor-pointer ${
                modalidadeSelecionada === "parcelado"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                PARCELADO
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  modalidadeSelecionada === "parcelado"
                    ? "text-[#0a0f1e]/90 font-semibold"
                    : "text-[#FFD700]"
                }`}
              >
                ATÉ 12X SEM JUROS
              </span>
            </button>

            <button
              type="button"
              onClick={() => setModalidadeSelecionada("recorrencia")}
              className={`py-3.5 px-3 flex flex-col items-center justify-center transition-all cursor-pointer ${
                modalidadeSelecionada === "recorrencia"
                  ? "bg-[#FFD700] text-[#0a0f1e] font-bold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <span className="block text-xs md:text-sm font-bold uppercase tracking-wider">
                C/ SUPORTE
              </span>
              <span
                className={`block text-[10px] md:text-xs mt-0.5 ${
                  modalidadeSelecionada === "recorrencia"
                    ? "text-[#0a0f1e]/80 font-semibold"
                    : "text-gray-400"
                }`}
              >
                MANUTENÇÃO MENSAL
              </span>
            </button>
          </div>
        </div>

        {/* Grade de 4 Planos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PLANOS_PROJETO.map((plano) => {
            const dados =
              modalidadeSelecionada === "avista"
                ? plano.avista
                : modalidadeSelecionada === "parcelado"
                ? plano.parcelado
                : plano.recorrencia;

            const sufixoValor =
              modalidadeSelecionada === "parcelado" ||
              modalidadeSelecionada === "recorrencia"
                ? "/mês"
                : "";

            return (
              <div
                key={plano.id}
                className={`relative bg-[#11182d] rounded-2xl p-7 flex flex-col justify-between text-center transition-all duration-300 hover:-translate-y-1 shadow-xl ${
                  plano.destaque
                    ? "border-2 border-[#FFD700] lg:scale-105 z-10"
                    : "border border-[#FFD700]/25 hover:border-[#FFD700]"
                }`}
              >
                <div className="absolute -top-3 right-4 bg-[#FFD700] text-[#0a0f1e] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                  {dados.badge}
                </div>

                {plano.destaque && (
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FFD700] mb-1">
                    Mais Escolhido
                  </span>
                )}

                <div>
                  <h3 className="text-base font-bold text-white mt-2 mb-2">
                    {plano.nomeEscopo}
                  </h3>
                  <p className="text-xs text-gray-400 mb-5 min-h-[2rem]">
                    {plano.subtitulo}
                  </p>

                  {/* Valor Principal */}
                  <div className="flex items-baseline justify-center gap-1 text-white">
                    <span className="text-base text-gray-400">R$</span>
                    <span className="text-4xl font-extrabold text-[#FFD700]">
                      {dados.valorDestaque}
                    </span>
                    {sufixoValor && (
                      <span className="text-sm text-gray-400">
                        {sufixoValor}
                      </span>
                    )}
                  </div>

                  {/* Valor Base / Detalhe de Cobrança */}
                  <div className="mt-2 space-y-3">
                    {modalidadeSelecionada === "avista" ? (
                      <p className="text-sm text-gray-400 line-through">
                        De: R$ {dados.valorOriginal}
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400">
                        Valor do projeto: R$ {dados.valorOriginal}
                      </p>
                    )}
                    <p className="text-xs text-gray-300 pt-2 border-t border-[#FFD700]/15">
                      {dados.observacao}
                    </p>
                  </div>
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
                    {modalidadeSelecionada === "avista"
                      ? "Contratar à Vista com 10% OFF"
                      : modalidadeSelecionada === "parcelado"
                      ? "Parcelar em até 12x sem juros"
                      : "Solicitar Projeto + Suporte"}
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
                Na prática para o seu negócio:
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
                Quero uma página assim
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