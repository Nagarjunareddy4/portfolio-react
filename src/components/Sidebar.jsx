import { useState } from "react";
import {
  FaHome,
  FaBookReader,
  FaList,
  FaLaptopCode,
  FaComments,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const NavLinks = ({ close }) => (
    <>
      {[
        ["#home", "Home", <FaHome />],
        ["#education", "Education", <FaBookReader />],
        ["#skills", "Skills", <FaList />],
        ["#experience", "Experience", <FaLaptopCode />],
        ["#contact", "Contact", <FaComments />],
      ].map(([href, label, icon]) => (
        <a
          key={label}
          href={href}
          onClick={close}
          className="flex items-center gap-3 hover:text-primary"
        >
          {icon} {label}
        </a>
      ))}
    </>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-3 bg-black/70 backdrop-blur">
        <span className="font-bold text-primary">Arjun</span>
        <button onClick={() => setOpen(true)}>
          <FaBars />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block fixed left-0 top-0 h-full w-64 bg-black/30 backdrop-blur border-r border-white/10">
        <div className="p-6 text-xl font-bold text-primary">Arjun</div>
        <nav className="px-6 space-y-4">
          <NavLinks />
        </nav>
      </aside>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 bg-black/60 z-40" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-darkBg z-50 transform transition ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between p-6">
          <span className="text-primary font-bold">Arjun</span>
          <FaTimes onClick={() => setOpen(false)} />
        </div>
        <nav className="px-6 space-y-4">
          <NavLinks close={() => setOpen(false)} />
        </nav>
      </aside>
    </>
  );
}
