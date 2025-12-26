import Reveal from "./Reveal";

const projects = [
  {
    title: "AKS Microservices Deployment",
    desc: "Deployed Java microservices on Azure AKS using Helm with CI/CD pipelines.",
    tech: ["Azure", "AKS", "Helm", "Docker"],
    link: "https://github.com/Nagarjunareddy4",
  },
  {
    title: "CI/CD with Azure DevOps",
    desc: "Automated build & release pipelines using YAML for containerized apps.",
    tech: ["Azure DevOps", "Docker", "Git"],
    link: "https://github.com/Nagarjunareddy4",
  },
  {
    title: "Monitoring & Alerting",
    desc: "Implemented Prometheus + Grafana dashboards with alert rules.",
    tech: ["Prometheus", "Grafana"],
    link: "https://github.com/Nagarjunareddy4",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pt-24 pb-20 px-6 md:ml-64">
      <Reveal>
        <h2 className="text-3xl font-bold text-primary mb-8">Projects</h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="bg-white dark:bg-darkCard p-6 rounded-xl border border-slate-200 dark:border-white/10 hover:scale-105 transition">
              <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map(t => (
                  <span key={t} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                className="text-primary text-sm underline"
              >
                View on GitHub →
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
