import Typed from "react-typed";
import { motion } from "framer-motion";
import profile from "../assets/Nagarjunareddy2.jpeg";

export default function Home() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 px-6 md:ml-64">
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I'm <span className="text-primary">Nagarjuna Reddy</span>
          </h1>
          <h2 className="mt-4 text-xl text-gray-400">
            <Typed strings={["Software Engineer at HCLTech"]} loop />
          </h2>
          <p className="mt-6 text-gray-400">
            Passionate DevOps engineer focused on Azure, AKS, CI/CD, and automation.
          </p>
          <a
            href="/Nagarjunareddy_Resume.pdf"
            className="inline-block mt-6 px-6 py-3 bg-primary rounded"
            download
          >
            Download Resume
          </a>
        </motion.div>

        <motion.img
          src={profile}
          className="w-64 rounded-full border-4 border-primary mx-auto"
        />
      </div>
    </section>
  );
}
