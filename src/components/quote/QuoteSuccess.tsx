/**
 * Quote Form - Success Screen
 * Displays after submission with estimate, reference ID, and action buttons
 */

import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Copy, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { EstimateResult } from "@/lib/estimate";

interface QuoteSuccessProps {
  estimate: EstimateResult | null;
  emailSent: boolean;
  emailError: string | null;
  clientEmail: string;
  onOpenEmail: () => void;
  onOpenWhatsApp: () => void;
  onCopyToClipboard: () => Promise<boolean>;
}

export function QuoteSuccess({
  estimate,
  emailSent,
  emailError,
  clientEmail,
  onOpenEmail,
  onOpenWhatsApp,
  onCopyToClipboard,
}: QuoteSuccessProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await onCopyToClipboard();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="space-y-8 text-center max-w-2xl mx-auto py-8">
      {/* Animated Checkmark */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 0.6,
          ease: [0.16, 0.84, 0.24, 1],
          delay: 0.2,
        }}
        className="flex justify-center"
      >
        <motion.div
          initial={{ rotate: -180 }}
          animate={{ rotate: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.16, 0.84, 0.24, 1],
            delay: 0.4,
          }}
        >
          <CheckCircle2
            size={80}
            className="text-[color:var(--gold)]"
            strokeWidth={1.5}
          />
        </motion.div>
      </motion.div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 0.84, 0.24, 1] }}
      >
        <h2 className="font-display text-4xl md:text-5xl text-[color:var(--midnight)]">
          {emailSent ? "Enquiry sent" : "Your enquiry is ready"}
        </h2>
        
        {/* Email Status Message */}
        {emailSent ? (
          <p className="mt-4 text-charcoal/75 font-light leading-relaxed">
            We've sent your project estimate to{" "}
            <span className="font-medium text-[color:var(--gold-deep)]">{clientEmail}</span>
            . A copy has also been sent to our team. We'll be in touch.
          </p>
        ) : emailError ? (
          <div className="mt-4 space-y-2">
            <p className="text-charcoal/75 font-light leading-relaxed">
              We couldn't send the automatic email, but you can still reach us using the buttons below.
            </p>
            <p className="text-sm text-red-600/80 font-light">
              Error: {emailError}
            </p>
          </div>
        ) : (
          <p className="mt-4 text-charcoal/75 font-light leading-relaxed">
            We've prepared your project details and estimate. Choose how you'd like to send
            it to us. We'll be in touch once we've reviewed it.
          </p>
        )}
      </motion.div>

      {/* Estimate Display */}
      {estimate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 0.84, 0.24, 1] }}
          className="relative bg-[color:var(--champagne)] border-2 border-[color:var(--gold)]/30 p-8"
        >
          <p className="eyebrow text-[color:var(--gold-deep)]">Your Estimate</p>
          <p className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--midnight)]">
            {estimate.range}
          </p>
          <p className="mt-2 text-sm text-charcoal/60">
            Reference:{" "}
            <span className="font-medium text-[color:var(--royal)] tracking-wider">
              {estimate.referenceId}
            </span>
          </p>
        </motion.div>
      )}

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 0.84, 0.24, 1] }}
        className="space-y-4"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Email Button */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            onClick={onOpenEmail}
            className="group flex items-center justify-center gap-3 bg-[color:var(--midnight)] px-6 py-4 text-sm tracking-[0.18em] text-ivory hover:bg-[color:var(--royal)] transition-all"
          >
            <Mail size={18} />
            <span>Open Email</span>
          </motion.button>

          {/* WhatsApp Button */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            onClick={onOpenWhatsApp}
            className="group flex items-center justify-center gap-3 bg-[color:var(--gold)] px-6 py-4 text-sm tracking-[0.18em] text-[color:var(--midnight)] hover:bg-[color:var(--gold-deep)] transition-all"
          >
            <MessageCircle size={18} />
            <span>Open WhatsApp</span>
          </motion.button>
        </div>

        {/* Copy to Clipboard */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopy}
          className="w-full flex items-center justify-center gap-3 border border-[color:var(--charcoal)]/30 px-6 py-3 text-xs uppercase tracking-[0.25em] text-charcoal hover:border-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-all"
        >
          <Copy size={14} />
          <span>{copied ? "Copied to Clipboard!" : "Copy Details"}</span>
        </motion.button>
      </motion.div>

      {/* Divider */}
      <div className="gold-rule opacity-40" />

      {/* Additional Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 0.84, 0.24, 1] }}
        className="space-y-4"
      >
        <p className="text-sm text-charcoal/60 font-light">
          While you wait, explore our recent work
        </p>
        <Link
          to="/portfolio"
          className="group inline-flex items-center justify-center gap-3 border border-[color:var(--gold)]/60 px-6 py-3 text-xs uppercase tracking-[0.25em] text-[color:var(--gold-deep)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] hover:border-[color:var(--gold)] transition-all"
        >
          Explore Portfolio
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </motion.div>

      {/* Footer Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="text-xs text-charcoal/50 font-light leading-relaxed max-w-md mx-auto"
      >
        This estimate is preliminary and subject to change after our initial consultation
        and site visit. We'll discuss your specific requirements and provide a detailed
        proposal.
      </motion.p>
    </div>
  );
}
