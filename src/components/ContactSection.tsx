import { FormEvent, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${body}`;
  };

  const validate = () => {
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete all four fields before preparing your email.');
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setNotice(
      `Opening your email client pre-addressed to ${PROFILE.email}. If nothing opens, click Copy Draft.`
    );
    window.location.href = buildMailtoHref();
  };

  const handleCopyDraft = async () => {
    if (!validate()) return;
    const draft = `To: ${PROFILE.email}\nSubject: ${subject.trim()}\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setNotice('Message draft copied to your clipboard.');
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 md:scroll-mt-12">
      <div className="pb-3 border-b border-[#DAD9D0]">
        <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A]">
          Contact
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5A626B]">
          Open to civil engineering roles, structural and infrastructure consulting, and research collaborations. Submitting opens your email client pre-addressed to{' '}
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[#10243A] underline underline-offset-4 decoration-[#DAD9D0] hover:decoration-[#8F7146]"
          >
            {PROFILE.email}
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[12px] font-medium text-[#252B32] mb-1"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              className="w-full px-3 py-2 text-[14px] text-[#252B32] bg-white/70 border border-[#DAD9D0] rounded focus:border-[#10243A] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[12px] font-medium text-[#252B32] mb-1"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organization.com"
              required
              className="w-full px-3 py-2 text-[14px] text-[#252B32] bg-white/70 border border-[#DAD9D0] rounded focus:border-[#10243A] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[12px] font-medium text-[#252B32] mb-1"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Opportunity, collaboration, or inquiry"
            required
            className="w-full px-3 py-2 text-[14px] text-[#252B32] bg-white/70 border border-[#DAD9D0] rounded focus:border-[#10243A] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[12px] font-medium text-[#252B32] mb-1"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share a brief note about the role, project, or question..."
            required
            className="w-full px-3 py-2 text-[14px] text-[#252B32] bg-white/70 border border-[#DAD9D0] rounded focus:border-[#10243A] focus:outline-none transition-colors resize-y"
          />
        </div>

        {error && (
          <p role="alert" className="text-[12.5px] font-medium text-[#8B2635]">
            {error}
          </p>
        )}

        {notice && !error && (
          <p
            role="status"
            className="text-[12.5px] text-[#10243A] bg-[#F0EFEA] border border-[#DAD9D0] rounded px-3.5 py-2"
          >
            {notice}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#F8F8F5] bg-[#10243A] hover:bg-[#193452] rounded transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" />
            Open in Email App
          </button>
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#10243A] border border-[#DAD9D0] hover:border-[#10243A] rounded transition-colors whitespace-nowrap"
          >
            {copiedDraft ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Draft Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Draft
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
