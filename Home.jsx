import Typed from "react-typed";
import profileImg from "../assets/Nagarjunareddy2.jpeg";

export default function Home() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 md:ml-64">
      <div className="max-w-5xl grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I'm <span className="text-primary">Nagarjuna Reddy</span>
          </h1>

          <h2 className="mt-4 text-xl text-gray-400">
            I'm a{" "}
            <Typed
              strings={["Software Engineer at HCLTech"]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </h2>

          <p className="mt-6 text-gray-400">
            Passionate cloud & DevOps engineer focused on Azure, AKS,
            automation, and scalable infrastructure.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/Nagarjunareddy_09-08-2001.pdf"
              className="px-6 py-3 bg-primary rounded-lg hover:scale-105 transition"
              download
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-primary rounded-lg hover:bg-primary transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <img
          src={profileImg}
          alt="Profile"
          className="w-64 md:w-80 rounded-full border-4 border-primary mx-auto"
        />
      </div>
    </section>
  );
}
