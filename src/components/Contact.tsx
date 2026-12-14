"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_1vj0ilr";
const EMAILJS_TEMPLATE_ID = "template_gqo6d8a";
const EMAILJS_PUBLIC_KEY = "uxEWjEblFPa2pUynB";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Mail, Send, CheckCircle, MapPin, Clock } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

const socials = [
  {
    icon: IconBrandGithub,
    label: "GitHub",
    href: "https://github.com/danyirfansyah",
    handle: "@danyirfansyah",
    iconColor: "text-snow",
  },
  {
    icon: IconBrandLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dany-irfansyah/",
    handle: "Dany Irfansyah",
    iconColor: "text-[#7c6cff]",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:danyirfansyah23@gmail.com",
    handle: "danyirfansyah23@gmail.com",
    iconColor: "text-[#ff5ca8]",
  },
];

const infoItems = [
  { icon: MapPin, label: "Location", value: "Indonesia" },
  { icon: Clock, label: "Response time", value: "Within 24 hours" },
];

function InputField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label className="block text-mist text-xs font-medium mb-2">
        {label}
      </label>
      <div className={`relative rounded-2xl border transition-all duration-200 ${focused ? "border-[#c86bff]/60 bg-white/[0.06]" : "border-white/10 bg-white/[0.03]"}`}>
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full px-4 py-3 bg-transparent text-white placeholder-white/25 focus:outline-none text-sm"
        />
        {focused && (
          <motion.div
            layoutId="input-focus"
            className="absolute inset-0 rounded-xl border border-[#c86bff]/30 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </div>
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    setError(false);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch {
      setError(true);
      setTimeout(() => setError(false), 4000);
    } finally {
      setSending(false);
    }
  };

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const orbA = useTransform(scrollYProgress, [0, 1], [-200, 120]);
  const orbB = useTransform(scrollYProgress, [0, 1], [200, -80]);

  return (
    <section id="contact" ref={sectionRef} className="relative bg-ink pt-32 pb-28 overflow-hidden">
      <motion.div style={{ y: orbA }} className="absolute -left-40 top-20 w-[36rem] h-[36rem] rounded-full bg-iris/20 blur-[140px] pointer-events-none" />
      <motion.div style={{ y: orbB }} className="absolute -right-40 bottom-0 w-[36rem] h-[36rem] rounded-full bg-rose/15 blur-[140px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-28"
        >
          <p className="text-[13px] uppercase tracking-[0.25em] text-mist mb-6">Contact</p>
          <h2 className="text-6xl md:text-[8.5rem] font-semibold tracking-[-0.05em] leading-[0.9] text-snow">
            Let&apos;s build
            <br />
            <span className="text-gradient">something great.</span>
          </h2>
          <p className="text-mist mt-8 max-w-lg mx-auto text-base md:text-xl leading-snug">
            Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Left: info + socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2"
          >
            <h3 className="text-snow font-semibold text-2xl tracking-tight mb-3">Get in touch</h3>
            <p className="text-mist text-[15px] leading-relaxed mb-8">
              I&apos;m currently open to new opportunities and freelance collaborations.
              Whether you have a question or just want to say hi, my inbox is always open.
            </p>

            {/* Info items */}
            <div className="flex flex-col gap-4 mb-8">
              {infoItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-snow/80" />
                  </div>
                  <div>
                    <p className="text-mist text-xs">{label}</p>
                    <p className="text-snow text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-2">
              {socials.map(({ icon: Icon, label, href, handle, iconColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-ink-3/80 border border-white/[0.06] hover:border-white/20 hover:translate-x-1 transition-all group"
                >
                  <div className={`w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center ${iconColor} shrink-0`}>
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-mist text-xs">{label}</p>
                    <p className="text-snow/80 text-sm truncate group-hover:text-snow transition-colors">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3"
          >
            <div className="p-6 md:p-10 rounded-[2rem] glass border border-white/[0.08]">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField
                    label="Name"
                    name="from_name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <InputField
                    label="Email"
                    name="from_email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>
                <InputField
                  label="Subject"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={(v) => setForm({ ...form, subject: v })}
                />
                <div>
                  <label className="block text-mist text-xs font-medium mb-2">
                    Message
                  </label>
                  <div
                    className={`relative rounded-2xl border transition-all duration-200 ${
                      focused ? "border-[#c86bff]/60 bg-white/[0.06]" : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      className="w-full px-4 py-3 bg-transparent text-white placeholder-white/25 focus:outline-none resize-none text-sm"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={sent || sending}
                  className={`w-full py-4 rounded-full font-medium flex items-center justify-center gap-2 text-sm transition-all ${
                    sent
                      ? "bg-green-500/15 border border-green-500/30 text-green-400 cursor-default"
                      : error
                      ? "bg-red-500/15 border border-red-500/30 text-red-400 cursor-default"
                      : sending
                      ? "bg-white/5 border border-white/10 text-mist cursor-wait"
                      : "bg-aurora text-white shadow-lg shadow-[#c86bff]/20 hover:shadow-[#c86bff]/40 hover:brightness-110"
                  }`}
                  whileHover={!sent && !sending ? { scale: 1.01 } : {}}
                  whileTap={!sent && !sending ? { scale: 0.99 } : {}}
                >
                  <AnimatePresence mode="wait">
                    {sent ? (
                      <motion.span key="sent" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-2">
                        <CheckCircle size={17} />
                        Message Sent Successfully!
                      </motion.span>
                    ) : error ? (
                      <motion.span key="error" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-2">
                        Failed to send. Try again.
                      </motion.span>
                    ) : sending ? (
                      <motion.span key="sending" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-2">
                        Sending...
                      </motion.span>
                    ) : (
                      <motion.span key="send" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-2">
                        <Send size={16} />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
