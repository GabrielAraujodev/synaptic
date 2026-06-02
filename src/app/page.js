import Link from "next/link";

const Navigation = () => (
  <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-gray-200/50 dark:border-gray-800/50">
    <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <span className="text-xl font-bold gradient-text">Synaptic</span>
      <div className="hidden sm:flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
        <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
        <a href="#como-funciona" className="hover:text-primary transition-colors">Como Funciona</a>
        <a href="#planos" className="hover:text-primary transition-colors">Planos</a>
        <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
      </div>
      <a href="#contato" className="gradient-bg text-white px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
        Começar
      </a>
    </nav>
  </header>
);

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-32 text-center relative">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary mb-8">
        Multi-plataforma • OpenCode • Claude • Gemini • Codex
      </div>
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
        AI Agents, Skills &{" "}
        <span className="gradient-text">Workflows</span>
        <br />
        para sua empresa
      </h1>
      <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
        Projetamos e construímos agentes de IA inteligentes que funcionam em
        todas as principais plataformas. Economize horas, automatize processos,
        escale seu negócio.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href="#contato" className="gradient-bg text-white px-8 py-3.5 rounded-full text-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
          Solicitar Consultoria
        </a>
        <a href="#servicos" className="px-8 py-3.5 rounded-full text-lg font-medium border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
          Ver Serviços
        </a>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
        <div>
          <div className="text-3xl font-bold gradient-text">3+</div>
          <div className="text-sm text-gray-500 mt-1">Plataformas</div>
        </div>
        <div>
          <div className="text-3xl font-bold gradient-text">100%</div>
          <div className="text-sm text-gray-500 mt-1">Customizável</div>
        </div>
        <div>
          <div className="text-3xl font-bold gradient-text">0</div>
          <div className="text-sm text-gray-500 mt-1">Lock-in</div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="servicos" className="py-24 bg-gray-50/50 dark:bg-gray-900/30">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Serviços</h2>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-16 max-w-xl mx-auto">
        Do diagnóstico à execução — entregamos soluções completas de AI agents
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "Consultoria Customizada",
            desc: "Diagnóstico de processos, desenho de arquitetura de agents e implementação sob medida para sua empresa.",
            items: ["Audit de automação", "Agent customizado", "Workflow multi-plataforma", "Treinamento in company"],
            from: "R$ 4.900",
          },
          {
            title: "Marketplace de Assets",
            desc: "Skills, agents e workflows pré-construídos, testados e prontos para usar em minutos.",
            items: ["Skills para opencode", "Agents Claude MCP", "Workflows Gemini", "Templates Codex"],
            from: "R$ 67",
          },
          {
            title: "Assinatura Premium",
            desc: "Acesso contínuo a novos assets, suporte prioritário e consultoria mensal inclusa.",
            items: ["Catálogo completo", "Suporte prioritário", "Consultoria mensal", "Novos lançamentos"],
            from: "R$ 67/mês",
          },
        ].map((service) => (
          <div
            key={service.title}
            className="gradient-card rounded-2xl p-8 flex flex-col hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">{service.desc}</p>
            <ul className="space-y-2 mb-8 flex-1">
              {service.items.map((item) => (
                <li key={item} className="text-sm flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <span className="text-primary">✓</span> {item}
                </li>
              ))}
            </ul>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold">{service.from}</span>
            </div>
            <a href="#contato" className="text-center gradient-bg text-white px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
              Saiba Mais
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="como-funciona" className="py-24">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Como Funciona</h2>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-16 max-w-xl mx-auto">
        Da descoberta à entrega em 4 passos simples
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { step: "01", title: "Diagnóstico", desc: "Mapeamos seus processos e identificamos onde AI agents geram mais impacto." },
          { step: "02", title: "Desenho", desc: "Projetamos a arquitetura dos agents — single ou multi-plataforma." },
          { step: "03", title: "Construção", desc: "Desenvolvemos, testamos e documentamos cada agent ou skill." },
          { step: "04", title: "Entrega", desc: "Implantamos, treinamos seu time e acompanhamos os resultados." },
        ].map((item) => (
          <div key={item.step} className="text-center">
            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-sm mx-auto mb-5">
              {item.step}
            </div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Platforms = () => (
  <section className="py-16 bg-gray-50/50 dark:bg-gray-900/30">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <p className="text-sm text-gray-500 uppercase tracking-widest mb-8">Compatível com todas as plataformas</p>
      <div className="flex flex-wrap items-center justify-center gap-10 text-gray-400">
        {["OpenCode", "Claude", "Gemini", "Codex"].map((name) => (
          <div key={name} className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-2xl gradient-card flex items-center justify-center text-xl font-bold gradient-text">
              {name[0]}
            </div>
            <span className="text-sm font-medium">{name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Plans = () => (
  <section id="planos" className="py-24">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Planos</h2>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-16 max-w-xl mx-auto">
        Escolha o plano ideal para seu momento
      </p>
      <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {[
          {
            name: "Essential",
            price: "R$ 67",
            period: "/mês",
            desc: "Para profissionais individuais",
            features: ["5 downloads/mês", "Acesso ao catálogo", "Comunidade Discord", "Assets após 30 dias"],
          },
          {
            name: "Pro",
            price: "R$ 247",
            period: "/mês",
            desc: "Para agências e PMEs",
            featured: true,
            features: ["20 downloads/mês", "Acesso imediato", "Suporte 48h", "2h/mês de consultoria", "Novos lançamentos"],
          },
          {
            name: "Enterprise",
            price: "R$ 997",
            period: "/mês",
            desc: "Para empresas de tecnologia",
            features: ["Downloads ilimitados", "Acesso antecipado beta", "Suporte 4h com SLA", "8h/mês dedicadas", "Security review trimestral"],
          },
        ].map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl p-8 flex flex-col ${
              plan.featured
                ? "gradient-bg text-white shadow-xl scale-105"
                : "gradient-card"
            }`}
          >
            {plan.featured && (
              <span className="text-xs font-medium bg-white/20 px-3 py-1 rounded-full w-fit mb-4">
                Mais Popular
              </span>
            )}
            <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
            <p className={`text-sm mb-6 ${plan.featured ? "text-white/80" : "text-gray-500"}`}>{plan.desc}</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className={`text-sm ${plan.featured ? "text-white/70" : "text-gray-400"}`}>{plan.period}</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="text-sm flex items-center gap-2">
                  <span>✓</span> {f}
                </li>
              ))}
            </ul>
            <a
              href="#contato"
              className={`text-center px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                plan.featured
                  ? "bg-white text-primary hover:bg-white/90"
                  : "gradient-bg text-white hover:opacity-90"
              }`}
            >
              Assinar
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contato" className="py-24 bg-gray-50/50 dark:bg-gray-900/30">
    <div className="max-w-3xl mx-auto px-4 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">Vamos construir juntos</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-lg mx-auto">
        Conte sobre seu projeto e vamos desenhar a melhor solução de AI agents para sua empresa.
      </p>
      <div className="max-w-md mx-auto space-y-4">
        <a
          href="mailto:contato@synaptic.ai"
          className="block w-full gradient-bg text-white px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
        >
          contato@synaptic.ai
        </a>
        <p className="text-sm text-gray-500">
          Respondemos em até 24h • Orçamento sem compromisso
        </p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-gray-200/50 dark:border-gray-800/50 py-8">
    <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="text-sm font-semibold gradient-text">Synaptic</span>
      <p className="text-xs text-gray-500">
        © 2026 Synaptic. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Platforms />
        <Plans />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
