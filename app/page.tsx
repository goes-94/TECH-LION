"use client";

import { ProjetoCard } from "../components/ProjetoCard";

export default function Home() {
  const whatsappUrl =
    "https://wa.me/5541995948068?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20as%20solu%C3%A7%C3%B5es%20da%20TechLion%20e%20solicitar%20uma%20pr%C3%A9-visualiza%C3%A7%C3%A3o.";

  return (
    <main className="bg-[#0a0f1e] min-h-screen text-white">
      {/* Navbar */}
      <header className="border-b border-white/10 px-6 py-4 sticky top-0 z-40 bg-[#0a0f1e]/95 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/Logo-TechLion.png"
              alt="TechLion Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="font-bold text-lg tracking-tighter">
              TECH<span className="text-[#FFD700]">LION</span>
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-6 text-xs sm:text-sm font-medium">
            <a
              href="#projetos"
              className="px-3 py-2 rounded-lg hover:text-[#FFD700] transition uppercase tracking-wider"
            >
              Soluções
            </a>
            <a
              href="#tecnologia"
              className="px-3 py-2 rounded-lg hover:text-[#FFD700] transition uppercase tracking-wider"
            >
              Arquitetura
            </a>
            <a
              href="#metodologia"
              className="px-3 py-2 rounded-lg hover:text-[#FFD700] transition uppercase tracking-wider"
            >
              Metodologia
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl bg-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition uppercase tracking-wider"
            >
              Contato
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700] bg-[#FFD700]/10 border border-[#FFD700]/30 px-4 py-1.5 rounded-full mb-6">
          Sistemas Web, Delivery Direto e Páginas de Conversão
        </span> */}

        <h1 className="text-8xl sm:text-7xl md:text-8xl font-bold tracking-tighter bg-gradient-to-r text-white bg-clip-text text-transparent">
          TECH LION
        </h1>

        <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mt-6 leading-relaxed font-medium">
          Construímos plataformas digitais, canais próprios de venda e páginas
          objetivas para empresas que querem{" "}
          <strong className="text-white">
            organizar a operação e transformar cliques em clientes
          </strong>
          .
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto">
          <a
            href="#projetos"
            className="px-7 py-3.5 rounded-xl bg-[#FFD700] text-[#0a0f1e] font-bold hover:brightness-110 transition text-center"
          >
            Explorar Soluções
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3.5 rounded-xl border-2 border-[#FFD700] text-[#FFD700] font-semibold hover:bg-[#FFD700] hover:text-[#0a0f1e] transition text-center"
          >
            Falar com a TechLion
          </a>
        </div>

        {/* Indicadores de Credibilidade / Clareza */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl mt-14 pt-8 border-t border-white/10 text-left">
          <div className="bg-[#11182d] border border-white/10 rounded-xl p-4">
            <p className="text-sm font-bold text-[#FFD700]">Foco no Resultado</p>
            <p className="text-xs text-gray-400 mt-1">
              Menos complexidade técnica e mais clareza para quem opera no dia
              a dia.
            </p>
          </div>
          <div className="bg-[#11182d] border border-white/10 rounded-xl p-4">
            <p className="text-sm font-bold text-[#FFD700]">
              Transparência Total
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Escopo objetivo, demonstrações reais e evolução contínua com o
              cliente.
            </p>
          </div>
          <div className="bg-[#11182d] border border-white/10 rounded-xl p-4">
            <p className="text-sm font-bold text-[#FFD700]">
              Atendimento Direto
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Comunicação ágil do alinhamento inicial até a publicação no ar.
            </p>
          </div>
        </div>
      </section>

      {/* Grid de Projetos */}
      <section className="max-w-7xl mx-auto px-6 py-8" id="projetos">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Portfólio e Plataformas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Soluções sob medida para o seu momento
          </h2>
          <p className="text-gray-400 mt-3 text-sm md:text-base">
            Conheça nossas frentes de atuação e veja detalhes, demonstrações e
            planos de cada produto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProjetoCard
            titulo="ALPHA GESTÃO"
            descricao="Centralização financeira, estoque, clientes e indicadores em um painel web em evolução com acesso antecipado."
            detalhes="Ver Detalhes"
            link="/projetos/alpha"
          />
          <ProjetoCard
            titulo="ROTA DO PEDIDO"
            descricao="Cardápio digital e painel de pedidos em tempo real para pizzarias e lanchonetes venderem direto sem comissão por pedido."
            detalhes="Ver Detalhes"
            link="/projetos/beta"
          />
          <ProjetoCard
            titulo="LANDING PAGE"
            descricao="Páginas rápidas, responsivas e estruturadas para apresentar sua marca, gerar confiança e direcionar leads para o WhatsApp."
            detalhes="Ver Detalhes"
            link="/projetos/gamma"
          />
          <ProjetoCard
            titulo="AGENDA VIVA"
            descricao="Soluções e aplicações focadas em experiência de uso intuitiva e organização do atendimento."
            detalhes="Ver Detalhes"
            link="/projetos/delta"
          />
        </div>
      </section>

      {/* Seção 1 de Tecnologia / Identidade */}
      <section className="py-20 bg-[#0a0f1e] text-white" id="tech">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
          {/* Lado Esquerdo: Imagem */}
          <div className="flex-1 relative w-full">
            <div className="absolute inset-0 bg-[#FFD700] blur-3xl opacity-10 rounded-full pointer-events-none" />
            <img
              src="/identidade-visual.webp"
              alt="Identidade Visual e Tecnologia TechLion"
              className="relative rounded-2xl border border-gray-700 shadow-2xl w-full max-h-[380px] object-cover hover:scale-[1.02] transition-transform duration-300"
            />
          </div>

          {/* Lado Direito: Conteúdo */}
          <div className="flex-1 space-y-6">
            <span className="text-[#FFD700] font-bold tracking-widest uppercase text-xs">
              Engenharia &amp; Experiência
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Arquitetura pensada para crescer sem travar
            </h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Unimos interface limpa, carregamento rápido e organização de dados
              para que a tecnologia apoie a rotina da sua empresa — em vez de
              criar mais burocracia para a sua equipe.
            </p>

            <ul className="space-y-3.5 text-gray-200">
              {[
                "Aplicações web modernas com Next.js e foco em performance",
                "Interfaces responsivas para celular, tablet e desktop",
                "Estrutura modular pronta para evoluir conforme sua demanda",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-[#FFD700] font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Seção 2 de Tecnologia / Segurança */}
      <section
        className="py-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row-reverse gap-12 items-center"
        id="tecnologia"
      >
        {/* Lado Visual */}
        <div className="relative w-full md:w-1/2">
          <div className="absolute inset-0 bg-[#FFD700] blur-3xl opacity-10 rounded-full pointer-events-none" />
          <div className="relative border border-gray-700 rounded-2xl p-2 bg-[#11182d] shadow-xl">
            <img
              src="/image-segurança-ssas-b2b.jpg"
              alt="Segurança e Estrutura SaaS TechLion"
              className="rounded-xl w-full h-72 object-cover"
            />
          </div>
        </div>

        {/* Lado Benefícios */}
        <div className="w-full md:w-1/2 space-y-6">
          <span className="text-[#FFD700] font-bold tracking-widest uppercase text-xs">
            Confiabilidade Operacional
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Segurança e estabilidade no dia a dia
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Cuidamos das boas práticas de hospedagem, proteção de acesso e
            organização de dados para que você opere com tranquilidade.
          </p>

          <ul className="space-y-3.5 text-gray-300">
            {[
              "Hospedagem em nuvem com conexões protegidas por HTTPS (SSL)",
              "Controle de acesso e organização por empresa ou unidade",
              "Acompanhamento técnico para ajustes e evoluções contínuas",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-200">
                <span className="text-[#FFD700] font-bold mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Metodologia */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="metodologia">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700]">
            Como trabalhamos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Nossa Metodologia de Entrega
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Diagnóstico e Alinhamento",
              desc: "Entendemos o momento do seu negócio, o público que você atende e o objetivo principal da entrega antes de sair construindo.",
            },
            {
              step: "02",
              title: "Construção e Validação",
              desc: "Desenvolvemos com foco em clareza visual, velocidade e usabilidade, validando as etapas com você de forma direta.",
            },
            {
              step: "03",
              title: "Publicação e Evolução",
              desc: "Colocamos no ar com orientação de uso e suporte para acompanhar os resultados e evoluir conforme a empresa cresce.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-8 border border-[#FFD700]/20 rounded-2xl bg-[#11182d] hover:border-[#FFD700] duration-300 transition-colors"
            >
              <div className="text-[#FFD700] font-bold text-4xl mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t border-[#FFD700]/10 bg-[#0a0f1e] pt-20 pb-12 px-6"
        id="contact"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/Logo-TechLion.png"
                alt="TechLion Logo"
                className="w-12 h-12 object-contain"
              />
              <span className="text-2xl font-bold text-white tracking-tight">
                TechLion
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Elevando negócios através de tecnologia aplicada, interfaces claras
              e soluções digitais construídas para gerar resultado real.
            </p>
          </div>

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
                  Soluções
                </a>
              </li>
              <li>
                <a
                  href="#tecnologia"
                  className="hover:text-[#FFD700] transition-colors"
                >
                  Arquitetura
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

          <div>
            <h4 className="text-[#FFD700] font-bold mb-6 uppercase tracking-wider text-sm">
              Contato
            </h4>
            <ul className="space-y-4 text-gray-400">
              <li className="text-white">Curitiba PR, BR</li>
              <li>
                <a
                  href="mailto:contato@techlion.com.br"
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
                  className="text-white hover:text-[#FFD700] underline underline-offset-4"
                >
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}