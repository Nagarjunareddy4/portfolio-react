import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="pt-24 pb-20 px-6 md:ml-64">
      <Reveal>
        <h2 className="text-3xl font-bold text-primary mb-6">Education</h2>
      </Reveal>

      <Reveal>
        <div className="bg-white dark:bg-darkCard p-6 rounded-xl">
          <h3>B.Tech – Computer Science</h3>
          <p>2018 – 2022 | CGPA 7.08</p>
        </div>
      </Reveal>
    </section>
  );
}
