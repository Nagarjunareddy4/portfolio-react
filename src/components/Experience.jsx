import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="pt-24 pb-20 px-6 md:ml-64">
      <Reveal>
        <h2 className="text-3xl font-bold text-primary mb-6">Experience</h2>
      </Reveal>

      <Reveal>
        <div className="bg-white dark:bg-darkCard p-6 rounded-xl">
          <h3>Software Engineer – HCLTech</h3>
          <p>2024 – Present</p>
        </div>
      </Reveal>
    </section>
  );
}
