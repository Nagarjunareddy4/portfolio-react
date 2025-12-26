import Reveal from "./Reveal";
import { FaCloud, FaSyncAlt, FaChartLine } from "react-icons/fa";

export default function Skills() {
  return (
    <section id="skills" className="pt-24 pb-20 px-6 md:ml-64">
      <Reveal>
        <h2 className="text-3xl font-bold text-primary mb-6">Skills</h2>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {[FaCloud, FaSyncAlt, FaChartLine].map((Icon, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="bg-white dark:bg-darkCard p-6 rounded-xl text-center">
              <Icon className="text-primary text-3xl mx-auto" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
