const Contact = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-black text-white">
      <div className="max-w-3xl w-full">

        <h1 className="text-6xl font-black text-center">
          Contact Me
        </h1>

        <p className="text-center text-zinc-400 mt-6">
          Let’s build something cinematic together.
        </p>

        <form className="mt-16 flex flex-col gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-900 p-5 rounded-2xl outline-none border border-white/10"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-zinc-900 p-5 rounded-2xl outline-none border border-white/10"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="bg-zinc-900 p-5 rounded-2xl outline-none border border-white/10"
          />

          <button className="bg-purple-600 py-5 rounded-2xl font-bold hover:scale-[1.02] duration-300">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contact;