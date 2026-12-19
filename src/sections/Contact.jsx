import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setIsSubmitted(false);
    setErrorMsg("");

    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    try {
      if (botToken && chatId) {
        const text = [
          "📩 New Portfolio Message",
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          `Message:\n${form.message}`,
        ].join("\n\n");

        const res = await fetch(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text,
            }),
          }
        );

        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.description || "Telegram API error");
        }
      } else {
        await emailjs.sendForm(
          import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
          formRef.current,
          import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
        );
      }

      setForm({ name: "", email: "", message: "" });
      formRef.current.reset();
      setIsSubmitted(true);
    } catch (error) {
      console.error("Contact Form Error:", error);
      setErrorMsg(
        "Could not send your message right now. Please try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-12 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#9933ff]/16 blur-[130px]" />
        <div className="absolute bottom-0 right-1/3 w-[24rem] h-[24rem] rounded-full bg-[#ec4899]/12 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-white-50 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc]" />
            <span>Have questions or ideas? Let&apos;s talk</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Get in{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-10 rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/55 via-white/15 to-[#ec4899]/45 shadow-[0_20px_60px_rgba(153,51,255,0.18)]"
        >
          <div className="rounded-2xl bg-gradient-to-br from-[#1b1230]/92 via-[#131022]/92 to-[#181226]/92 backdrop-blur-md p-6 sm:p-8 md:p-10">
            {isSubmitted ? (
              <div className="w-full text-center py-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 text-xl">
                  ✓
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Thank you!
                </h3>
                <p className="text-[#aaa6c3] mb-6">
                  Your message has been sent successfully. I&apos;ll get back to
                  you soon!
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#9933ff] to-[#7c3aed] hover:from-[#a855f7] hover:to-[#8b5cf6] text-white font-semibold shadow-[0_0_24px_rgba(153,51,255,0.35)] transition-all cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-5"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white-50 mb-2"
                  >
                    Your name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="What's your name?"
                    className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl !bg-white/[0.05] border border-white/15 focus:border-[#c084fc] focus:outline-none text-white placeholder:text-[#839CB5] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white-50 mb-2"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="What's your email address?"
                    className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl !bg-white/[0.05] border border-white/15 focus:border-[#c084fc] focus:outline-none text-white placeholder:text-[#839CB5] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-white-50 mb-2"
                  >
                    Your message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    rows="4"
                    className="w-full px-4 py-3.5 text-sm sm:text-base rounded-xl !bg-white/[0.05] border border-white/15 focus:border-[#c084fc] focus:outline-none text-white placeholder:text-[#839CB5] transition-colors resize-y"
                    required
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/25 rounded-lg px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#9933ff] to-[#7c3aed] hover:from-[#a855f7] hover:to-[#8b5cf6] disabled:opacity-60 text-white font-semibold shadow-[0_0_28px_rgba(153,51,255,0.35)] transition-all cursor-pointer"
                >
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
