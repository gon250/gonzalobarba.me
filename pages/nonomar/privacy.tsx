import Link from "next/link";
import NonomarLayout, { NonomarPageProps, nonomarProps, titleFont } from "../../components/nonomar/layout";
import { content, UPDATED } from "../../components/nonomar/content";

export const getServerSideProps = nonomarProps;

export default function NonomarPrivacy({ lang }: NonomarPageProps) {
  const t = content[lang].privacy;
  const contactHref = lang === "es" ? "/nonomar?lang=es#contact" : "/nonomar#contact";

  return (
    <NonomarLayout lang={lang} path="/nonomar/privacy" title={t.title}>
      <article className="rounded-[26px] bg-[--paper] p-6 sm:p-8">
        <h2 className={`${titleFont.className} text-3xl mb-6`}>{t.heading}</h2>

        <div className="rounded-[20px] bg-[#FFF0CD] text-[#0B3140] dark:bg-[#0A2A3A] dark:text-[#EAF6F7] p-5 mb-10">
          <p className="text-lg font-bold mb-2">{t.summaryTitle}</p>
          <ul className="list-disc pl-5 space-y-1">
            {t.summary.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </div>

        <div className="space-y-8">
          {t.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h3 className="text-xl font-bold">{section.title}</h3>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && (
                <ul className="list-disc pl-5 space-y-1">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.after?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>

        <p className="mt-10">
          <Link href={contactHref} className="font-bold text-[--link] hover:underline">{t.contact}</Link>
        </p>
        <p className="mt-4 text-sm">{UPDATED[lang]}</p>
      </article>
    </NonomarLayout>
  );
}
