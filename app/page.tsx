export default function IngRankoPortfolio() {
  const skills = {
    languages: ["HTML5", "CSS3", "JavaScript", "PHP", "Java", "SQL (MySQL / Oracle)"],
    concepts: ["MVC (Model View Controller)", "DAO (Data Access Object)", "Systèmes distribués", "Base de données relationnelles", "Développement web dynamique"],
    tools: ["Git / GitHub", "NetBeans", "Apache Tomcat", "XAMPP / WAMP"],
  };

  const projects = [
    {
      title: "Application de gestion de vente de voitures",
      stack: "Java EE + MySQL",
      desc: "Application conçue pour gérer les ventes, les clients et le suivi des véhicules dans un environnement dynamique.",
    },
    {
      title: "Chat en ligne",
      stack: "PHP + MySQL + MVC",
      desc: "Système de messagerie web structuré avec une architecture claire pour faciliter l’organisation du code.",
    },
    {
      title: "DDR Rent & Car",
      stack: "PHP / JavaScript / MySQL",
      desc: "Plateforme de location de voitures pensée pour simplifier la gestion des réservations et des véhicules.",
    },
    {
      title: "Projet académique type OAVCT",
      stack: "Web + Base de données",
      desc: "Projet orienté gestion et structuration de données dans un cadre académique appliqué.",
    },
    {
      title: "Ing Ranko",
      stack: "Portfolio personnel",
      desc: "Site vitrine professionnel permettant de présenter mon profil, mes compétences et mes réalisations.",
    },
  ];

  const contact = [
    { label: "Email", value: "dwencydorsennrene@gmail.com", href: "mailto:dwencydorsennrene@gmail.com" },
    { label: "Téléphone", value: "(+509) 4751-6454", href: "tel:+50947516454" },
    { label: "Pays", value: "Haïti", href: null },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 lg:px-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
                Portfolio • Ing Ranko
              </p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                Dwency Dorsen’N RENÉ
              </h1>
              <p className="mt-4 text-lg text-slate-300 md:text-xl">
                Étudiant finissant en Sciences Informatiques à l’Université INUKA, passionné par le développement web,
                les bases de données et la création de solutions numériques utiles.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projets"
                  className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-900 shadow-lg transition hover:scale-[1.02]"
                >
                  Voir mes projets
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-white/20 px-5 py-3 font-medium text-white transition hover:bg-white/10"
                >
                  Me contacter
                </a>
              </div>
            </div>

            <div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Profil</p>
                  <div className="mt-5 space-y-4 text-slate-300">
                    <div>
                      <span className="block text-sm text-slate-400">Domaine</span>
                      <span className="text-base text-white">Informatique / Développement Web</span>
                    </div>
                    <div>
                      <span className="block text-sm text-slate-400">Statut</span>
                      <span className="text-base text-white">Étudiant finissant en Sciences Informatiques</span>
                    </div>
                    <div>
                      <span className="block text-sm text-slate-400">Établissement</span>
                      <span className="text-base text-white">Université INUKA</span>
                    </div>
                    <div>
                      <span className="block text-sm text-slate-400">Langues</span>
                      <span className="text-base text-white">Créole (courant), Français (intermédiaire), Anglais (débutant)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-6 py-16 md:px-10 lg:px-12">
        <section id="apropos" className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">À propos</p>
            <h2 className="mt-3 text-3xl font-bold">Une vitrine professionnelle pour mon parcours</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Ing Ranko est un portfolio personnel conçu pour présenter mon profil, mes compétences, mes projets et mes
              réalisations en informatique. Ce site a pour objectif de servir de CV en ligne interactif afin de faciliter
              la recherche de stages, d’emplois, de collaborations et de projets freelance.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Objectif professionnel</p>
            <h2 className="mt-3 text-3xl font-bold">Construire des solutions modernes et utiles</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Mon ambition est de devenir un développeur logiciel professionnel, spécialisé en développement web et en
              systèmes d’information, capable de concevoir des applications performantes, bien structurées et adaptées
              aux besoins réels des entreprises.
            </p>
          </div>
        </section>

        <section id="competences">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Compétences</p>
            <h2 className="mt-3 text-3xl font-bold">Mes compétences techniques</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl">
              <h3 className="text-xl font-semibold">Langages</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {skills.languages.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl">
              <h3 className="text-xl font-semibold">Concepts maîtrisés</h3>
              <ul className="mt-5 space-y-3 text-slate-300">
                {skills.concepts.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl">
              <h3 className="text-xl font-semibold">Outils</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {skills.tools.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projets">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Réalisations</p>
            <h2 className="mt-3 text-3xl font-bold">Projets réalisés</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-xl transition hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                    {project.stack}
                  </span>
                </div>
                <p className="mt-4 leading-7 text-slate-300">{project.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="vision" className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Vision</p>
            <h2 className="mt-3 text-3xl font-bold">Contribuer à la transformation numérique</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Je souhaite créer des solutions numériques utiles en Haïti et à l’international, participer à la
              digitalisation des services et évoluer vers des projets plus complexes, innovants et à fort impact.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Valeur ajoutée</p>
            <h2 className="mt-3 text-3xl font-bold">Rigueur, motivation et adaptation</h2>
            <p className="mt-4 text-slate-300 leading-7">
              Mon parcours me permet d’allier sérieux, curiosité, sens de l’organisation et volonté d’apprendre. Je suis
              motivé à travailler sur des projets concrets et à continuer à progresser dans le domaine informatique.
            </p>
          </div>
        </section>

        <section id="contact" className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Contact</p>
          <h2 className="mt-3 text-3xl font-bold">Restons en contact</h2>
          <p className="mt-4 max-w-2xl text-slate-300 leading-7">
            Vous recherchez un stagiaire, un collaborateur ou un jeune développeur motivé pour un projet web ? Je reste
            disponible pour toute opportunité professionnelle, académique ou freelance.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {contact.map((item) => (
              <div key={item.label} className="rounded-[1.5rem] border border-white/10 bg-slate-900/40 p-5">
                <p className="text-sm text-slate-400">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-2 block text-lg font-medium text-white hover:underline">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-lg font-medium text-white">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400 md:px-10 lg:px-12">
        © {new Date().getFullYear()} Ing Ranko — Portfolio de Dwency Dorsen’N RENÉ
      </footer>
    </div>
  );
}
