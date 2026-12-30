import { FormEvent, useState } from "react";
import NonomarLayout, { NonomarPageProps, nonomarProps, titleFont } from "../../components/nonomar/layout";
import { content } from "../../components/nonomar/content";

export const getServerSideProps = nonomarProps;

const inputClass =
  "w-full px-4 py-3 border-2 border-[#0B3140]/25 rounded-2xl bg-white text-[#0B3140] focus:outline-none focus:border-[#0B7388] focus:ring-2 focus:ring-[#0B7388] dark:bg-[#0A2A3A] dark:border-[#BFE3EA]/30 dark:text-[#EAF6F7] dark:focus:border-[#19B4C4] dark:focus:ring-[#19B4C4]";

export default function NonomarSupport({ lang }: NonomarPageProps) {
  const t = content[lang].support;
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/nonomar-support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error();
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <NonomarLayout lang={lang} path="/nonomar" title={t.title} gallery>
      <section className="mb-12 rounded-[26px] bg-[--paper] p-6 sm:p-8">
        <h2 className={`${titleFont.className} text-3xl mb-3`}>{t.heading}</h2>
        <p className="text-lg">{t.intro}</p>
      </section>

      <section className="mb-12 space-y-3">
        <h3 className={`${titleFont.className} text-3xl mb-4 text-white`}>{t.faqTitle}</h3>
        {t.faq.map(([question, answer]) => (
          <details key={question} className="rounded-[20px] bg-[--paper] px-5 py-4">
            <summary className="cursor-pointer text-lg font-bold">{question}</summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </section>

      <section id="contact" className="rounded-[26px] bg-[--paper] p-6 sm:p-8">
        <h3 className={`${titleFont.className} text-3xl mb-6`}>{t.formTitle}</h3>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Honeypot for bots, hidden from people and screen readers. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div>
            <label htmlFor="name" className="block font-bold mb-2">{t.form.name}</label>
            <input id="name" name="name" type="text" required minLength={2} autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className="block font-bold mb-2">{t.form.email}</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
          </div>
          <div>
            <label htmlFor="topic" className="block font-bold mb-2">{t.form.topic}</label>
            <select id="topic" name="topic" className={inputClass} defaultValue="purchase">
              {Object.entries(t.form.topics).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block font-bold mb-2">{t.form.message}</label>
            <textarea id="message" name="message" rows={5} required minLength={10} maxLength={5000} className={inputClass} />
          </div>
          <p className="text-sm">{t.form.privacyNote}</p>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto min-h-[54px] px-10 text-lg font-extrabold rounded-2xl bg-[#FF5A45] text-[#2A0803] hover:brightness-105 active:scale-[0.97] transition disabled:opacity-50"
          >
            {status === "loading" ? t.form.sending : t.form.send}
          </button>
          {status === "success" && (
            <p className="font-bold text-green-700 dark:text-green-300" role="status" aria-live="polite">{t.form.success}</p>
          )}
          {status === "error" && (
            <p className="font-bold text-red-700 dark:text-red-300" role="alert" aria-live="assertive">{t.form.error}</p>
          )}
        </form>
      </section>
    </NonomarLayout>
  );
}
