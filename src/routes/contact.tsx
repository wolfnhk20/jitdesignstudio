import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Send } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StudioSidebar } from "@/components/layout/StudioSidebar";
import { motion } from "framer-motion";
import { sendContactEmail } from "@/server/contact";
import { STUDIO_INFO } from "@/data/studio";
import { buildBreadcrumbSchema } from "@/lib/seo";

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://jitdesignstudio.in/contact" }],
    meta: [
      { title: "Contact an Interior Designer in Pune | JIT Design Studio" },
      {
        name: "description",
        content:
          "Planning an interior design project in Pune? Contact JIT Design Studio in Dhankawadi by phone, email, WhatsApp or the enquiry form.",
      },
      { property: "og:title", content: "Contact an Interior Designer in Pune | JIT Design Studio" },
      {
        property: "og:description",
        content: "Tell us about your space and what you'd like to change.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await sendContactEmail({ data: formData });
      if (!result.success) throw new Error("Email delivery failed");
      setEmailSent(true);
      setSubmitted(true);
    } catch {
      const subject = encodeURIComponent(`Enquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
      );
      setEmailSent(false);
      setSubmitted(true);
      window.location.href = `mailto:${STUDIO_INFO.email}?subject=${subject}&body=${body}`;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I'm ${formData.name}. ${formData.message || "I'd like to discuss a project with you."}`
    );
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />

      {/* Hero Section */}
      <section className="relative pt-44 pb-20 md:pt-56 md:pb-28 bg-[color:var(--midnight)] text-ivory overflow-hidden">
        <div className="absolute inset-0 ambient-glow opacity-70" />
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow text-[color:var(--gold)]">Let's Talk</p>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] text-balance">
              Start a conversation about
              <em className="not-italic text-[color:var(--gold)]"> your home.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 self-end">
            <p className="text-ivory/70 leading-relaxed font-light">
              Tell us about the space, what you'd like to change and when you're hoping to
              start. You can message, call or visit us in Dhankawadi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1300px] px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal>
              {!submitted ? (
                <div className="relative bg-white shadow-[0_30px_80px_-40px_rgba(8,12,30,0.35)] ring-1 ring-[color:var(--charcoal)]/10 p-8 md:p-12">
                  {/* Gold Corner Decorations */}
                  <span className="pointer-events-none absolute -top-px -left-px h-8 w-8 border-t-2 border-l-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -top-px -right-px h-8 w-8 border-t-2 border-r-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -bottom-px -left-px h-8 w-8 border-b-2 border-l-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -bottom-px -right-px h-8 w-8 border-b-2 border-r-2 border-[color:var(--gold)]" />

                  <h2 className="font-display text-3xl text-[color:var(--midnight)]">
                    Send us a message
                  </h2>
                  <p className="mt-3 text-charcoal/70 font-light">
                    Or if you'd prefer a detailed project estimate,{" "}
                    <Link
                      to="/quote"
                      className="text-[color:var(--gold-deep)] hover:text-[color:var(--gold)] underline underline-offset-2"
                    >
                      get a quote here
                    </Link>
                    .
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    {/* Honeypot field for bots */}
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[color:var(--royal)] mb-2"
                      >
                        Your name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[color:var(--charcoal)]/20 focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] outline-none transition-colors"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[color:var(--royal)] mb-2"
                        >
                          Email address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-[color:var(--charcoal)]/20 focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[color:var(--royal)] mb-2"
                        >
                          Phone number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-[color:var(--charcoal)]/20 focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[color:var(--royal)] mb-2"
                      >
                        What's on your mind?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[color:var(--charcoal)]/20 focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] outline-none transition-colors resize-none"
                        placeholder="Tell us a bit about your project, or ask us anything..."
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 0 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 flex items-center justify-center gap-3 bg-[color:var(--midnight)] px-8 py-4 text-sm tracking-[0.18em] text-ivory hover:bg-[color:var(--royal)] transition-colors disabled:opacity-50"
                      >
                        <Send size={16} />
                        <span>{isSubmitting ? "SENDING..." : "SEND MESSAGE"}</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 0 }}
                        type="button"
                        onClick={openWhatsApp}
                        className="flex-1 flex items-center justify-center gap-3 bg-[color:var(--gold)] px-8 py-4 text-sm tracking-[0.18em] text-[color:var(--midnight)] hover:bg-[color:var(--gold-deep)] transition-colors"
                      >
                        <Phone size={16} />
                        <span>WHATSAPP US</span>
                      </motion.button>
                    </div>

                    <p className="text-xs text-charcoal/50 font-light">
                      We send your message directly. If email delivery is unavailable,
                      your email client will open with a pre-filled draft.
                    </p>
                  </form>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative bg-white shadow-[0_30px_80px_-40px_rgba(8,12,30,0.35)] ring-1 ring-[color:var(--charcoal)]/10 p-8 md:p-12 text-center"
                >
                  {/* Gold Corner Decorations */}
                  <span className="pointer-events-none absolute -top-px -left-px h-8 w-8 border-t-2 border-l-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -top-px -right-px h-8 w-8 border-t-2 border-r-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -bottom-px -left-px h-8 w-8 border-b-2 border-l-2 border-[color:var(--gold)]" />
                  <span className="pointer-events-none absolute -bottom-px -right-px h-8 w-8 border-b-2 border-r-2 border-[color:var(--gold)]" />

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[color:var(--gold)]/10 mb-6"
                  >
                    <Send size={32} className="text-[color:var(--gold-deep)]" />
                  </motion.div>

                  <h3 className="font-display text-3xl text-[color:var(--midnight)]">
                    {emailSent ? "Message sent" : "Email draft ready"}
                  </h3>
                  <p className="mt-4 text-charcoal/75 font-light leading-relaxed">
                    {emailSent
                      ? "We've received your message and will be in touch."
                      : "Please send the pre-filled draft in your email client. If it didn't open, you can reach us on WhatsApp or call us directly."}
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-sm text-[color:var(--gold-deep)] hover:text-[color:var(--gold)] underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </Reveal>
          </div>

          {/* Studio Details Sidebar */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <StudioSidebar />
          </Reveal>
        </div>
      </section>
    </>
  );
}
