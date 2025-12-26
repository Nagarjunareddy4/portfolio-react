export default function Contact() {
  return (
    <section id="contact" className="pt-24 pb-20 px-6 md:ml-64">
      <h2 className="text-3xl font-bold text-primary mb-6">Contact</h2>

      <form
        action="https://formspree.io/f/xqapyvwq"
        method="POST"
        className="max-w-xl space-y-4"
      >
        <input name="name" placeholder="Name" className="w-full p-3 rounded" />
        <input name="email" placeholder="Email" className="w-full p-3 rounded" />
        <textarea name="message" placeholder="Message" className="w-full p-3 rounded" />
        <button className="px-6 py-3 bg-primary rounded">Send</button>
      </form>
    </section>
  );
}
