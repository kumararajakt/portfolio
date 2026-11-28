import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onNotify(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      onNotify('Could not copy email');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: 'Please fill out all fields.', type: 'error' });
      return;
    }

    setStatus({
      text: `Thanks, ${name.trim()}! Your message has been recorded (connect a backend or Formspree to send emails).`,
      type: 'success',
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-5xl border-t border-slate-200 px-5 py-18 dark:border-slate-800">
      <div className="mb-9">
        <span className="mb-1.5 inline-block font-mono text-xs text-indigo-600 dark:text-indigo-400">
          04 / Contact
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
          Let&apos;s build something together
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="mb-5 text-slate-600 dark:text-slate-400">
            Have a project in mind, a role to discuss, or just want to say hello? Send me a message or copy my email
            address directly.
          </p>
          <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white py-2 pr-2.5 pl-4 dark:border-slate-800 dark:bg-slate-900">
            <code className="text-sm text-slate-800 dark:text-slate-200">{PROFILE.email}</code>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600"
            >
              Copy Email
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-[#0b0f19] dark:text-slate-100"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-[#0b0f19] dark:text-slate-100"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell me about your project..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-[#0b0f19] dark:text-slate-100"
            />
          </div>

          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Send Message
          </button>

          <p
            className={`min-h-5 text-xs ${
              status?.type === 'success'
                ? 'text-emerald-500'
                : status?.type === 'error'
                  ? 'text-rose-500'
                  : 'text-transparent'
            }`}
            role="status"
            aria-live="polite"
          >
            {status?.text ?? ''}
          </p>
        </form>
      </div>
    </section>
  );
}
