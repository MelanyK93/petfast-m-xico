import React from "react";

export default function LegalDocument({ eyebrow, title, updated, intro, sections }) {
  return (
    <article className="max-w-3xl mx-auto">
      <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
        ✦ {eyebrow}
      </span>
      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A1F44] leading-tight mb-2">
        {title}
      </h1>
      <p className="text-xs text-slate-400 mb-6">Última actualización: {updated}</p>

      {intro && <p className="text-sm text-slate-600 leading-relaxed mb-8">{intro}</p>}

      <div className="space-y-7">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0A1F44] mb-2">
              {i + 1}. {s.title}
            </h2>
            {s.paragraphs?.map((p, j) => (
              <p key={j} className="text-sm text-slate-600 leading-relaxed mb-2">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 mt-2">
                {s.bullets.map((b, j) => (
                  <li key={j} className="text-sm text-slate-600 leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-3xl bg-slate-50 border border-slate-100 p-6">
        <p className="text-sm text-slate-600 leading-relaxed">
          Para cualquier duda sobre este documento escríbenos a{" "}
          <a href="mailto:contacto@petfast.com.mx" className="font-bold text-[#005CB9] hover:underline">
            contacto@petfast.com.mx
          </a>
          .
        </p>
      </div>
    </article>
  );
}