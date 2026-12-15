import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Heart, ShieldCheck, MessageCircle, Sparkles, LockKeyhole, ChevronDown, Check, Coffee, MoveUpRight } from "lucide-react";
import portrait from "../assets/cafe-portrait.asset.json";

const destination = "https://analise.click/a/5y2vS0pojS41PZ";
const title = "Luv-ver — Nowa znajomość zaczyna się od cześć";
const description = "Daj szansę nowej znajomości. Poznawaj, rozmawiaj i odkrywaj możliwości w swoim tempie. Miejsce dla osób pełnoletnich.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function CallToAction({ children = "Poznaj kogoś nowego", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <a className={`cta ${className}`} href={destination}>{children}<ArrowRight size={19} aria-hidden="true" /></a>;
}

const benefits = [
  { icon: MessageCircle, tag: "BEZ NIEPOTRZEBNEJ PRESJI", title: "Najpierw rozmowa.\nPotem zobaczysz.", text: "Jedno cześć może być początkiem czegoś ciekawego. Nie musisz od razu wiedzieć, dokąd to prowadzi." },
  { icon: Heart, tag: "NA TWOICH ZASADACH", title: "Twoje tempo.\nTwoje wybory.", text: "Luźna rozmowa, wspólna kawa czy coś więcej? To Ty decydujesz, jakiej znajomości szukasz." },
  { icon: Sparkles, tag: "OTWÓRZ SIĘ NA NOWE", title: "Mniej zastanawiania.\nWięcej możliwości.", text: "Wyjdź poza codzienny krąg znajomych. Daj sobie szansę poznać kogoś, kogo inaczej nie spotkasz." },
];
const faqs = [
  ["Dla kogo jest ta strona?", "Dla osób pełnoletnich (18+), które chcą poznać kogoś nowego. Niezależnie od tego, czy szukasz rozmowy, randki czy bliższej znajomości."],
  ["Co się stanie po kliknięciu przycisku?", "Przejdziesz do zewnętrznego serwisu, gdzie możesz sprawdzić aktualną ofertę i dostępne możliwości. Ta strona nie zakłada konta ani nie zbiera Twoich danych."],
  ["Czy korzystanie z serwisu jest płatne?", "Warunki rejestracji, ewentualne opłaty i dostępne funkcje określa serwis docelowy. Sprawdź je przed założeniem konta lub zakupem."],
  ["Jak zadbać o bezpieczeństwo podczas poznawania osób?", "Nie udostępniaj danych finansowych ani poufnych informacji. Na pierwsze spotkanie wybierz miejsce publiczne i poinformuj zaufaną osobę o swoich planach."],
];

function Index() {
  return <div className="landing">
    <header className="site-header wrap">
      <a href={destination} className="brand" aria-label="Luv-ver — poznaj kogoś nowego"><span className="brand-symbol"><Heart size={22} strokeWidth={2.2} /></span>Luv-ver<span className="brand-dot">.</span></a>
      <nav aria-label="Nawigacja główna"><a href="#jak-to-dziala">Jak to działa</a><a href="#dlaczego">Dlaczego Luv-ver</a><a href="#pytania">Pytania i odpowiedzi</a></nav>
      <a href={destination} className="header-cta">Dołącz teraz <MoveUpRight size={15} /></a>
    </header>
    <main>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span /> NOWE ZNAJOMOŚCI. NOWE MOŻLIWOŚCI.</div>
          <h1 id="hero-title">Czas na kogoś,<br />z kim poczujesz<br /><span>to coś.</span><svg className="heading-spark" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 2v14M25 34v14M2 25h14M34 25h14M8 8l10 10M32 32l10 10M8 42l10-10M32 18 42 8" /></svg></h1>
          <p className="hero-description">Ciekawa rozmowa. Wspólny uśmiech. Może coś więcej.<br className="desktop-break" /> Poznaj kogoś nowego — bez presji, w swoim tempie.</p>
          <CallToAction />
          <div className="cta-note"><LockKeyhole size={13} /> Bez formularzy na tej stronie <span>•</span> Tylko dla osób 18+</div>
          <div className="hero-bottom"><div className="small-heart"><Heart size={18} /></div><p>Nie szukaj idealnego momentu.<br /><strong>Zacznij od zwykłego „cześć”.</strong></p></div>
        </div>
        <div className="hero-visual">
          <div className="photo-frame"><img src={portrait.url} width={1152} height={1440} fetchPriority="high" alt="Uśmiechnięta kobieta z filiżanką kawy na słonecznym tarasie" /><span className="photo-label"><Coffee size={15} /> Dobre rzeczy zaczynają się od rozmowy</span></div>
          <div className="floating-note"><span className="note-icon"><MessageCircle size={21} /></span><div><strong>Małe „cześć”.</strong><span>Całkiem nowe możliwości.</span></div><span className="note-heart"><Heart size={19} /></span></div>
          <div className="visual-spark" aria-hidden="true">✳</div>
          <div className="visual-caption">Więcej chwil. Mniej „co by było, gdyby”.</div>
        </div>
      </section>
      <section className="values-strip" aria-label="Twoje wybory"><div className="wrap values-inner"><span><ShieldCheck /> Świadome decyzje</span><span><Heart /> Znajomości na Twoich zasadach</span><span><MessageCircle /> Rozmowa to dobry początek</span><span className="age-value">18+ <span>Tylko dla dorosłych</span></span></div></section>
      <section className="benefits-section wrap" id="dlaczego">
        <div className="section-top"><div><div className="eyebrow">MNIEJ KOMPLIKACJI, WIĘCEJ CHEMII</div><h2>Nowa znajomość.<br />Po prostu.</h2></div><p>Nie każda rozmowa zmieni Twoje życie.<br />Ale każda może być dobrym początkiem.</p></div>
        <div className="benefit-grid">{benefits.map(({ icon: Icon, tag, title: heading, text }) => <article className="benefit-card" key={tag}><div className="benefit-icon"><Icon size={24} /></div><span className="card-tag">{tag}</span><h3>{heading}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="steps-section wrap" id="jak-to-dziala">
        <div className="steps-heading"><div className="eyebrow">TWÓJ PIERWSZY KROK</div><h2>Od „może” do „cześć”.</h2><p>Nie musisz mieć planu na wszystko. Wystarczy zacząć.</p></div>
        <div className="steps-grid">{[
          ["01", "Zrób pierwszy krok", "Kliknij i przejdź do serwisu, w którym zaczyna się nowa znajomość."],
          ["02", "Sprawdź możliwości", "Zapoznaj się z ofertą i zasadami. Zdecyduj, czy to miejsce dla Ciebie."],
          ["03", "Daj szansę rozmowie", "Jeśli chcesz, dołącz i poznawaj nowe osoby — w swoim tempie."],
        ].map(([num, heading, text]) => <article className="step" key={num}><span className="step-number">{num}</span><h3>{heading}</h3><p>{text}</p></article>)}</div>
        <CallToAction>Zrób pierwszy krok</CallToAction>
      </section>
      <section className="faq-section wrap" id="pytania"><div><div className="eyebrow">DOBRZE WIEDZIEĆ</div><h2>Małe pytania.<br />Jasne odpowiedzi.</h2><p>Bez niedomówień. Zanim zaczniesz.</p><div className="faq-note"><ShieldCheck size={18} /> Twoje bezpieczeństwo ma znaczenie.</div></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div></section>
      <section className="final-section wrap"><span className="final-heart"><Heart size={27} /></span><div className="eyebrow">A GDYBY TAK ZACZĄĆ DZIŚ?</div><h2>Twoja następna znajomość<br />może zacząć się tutaj.</h2><p>Jeden mały krok. Nowe możliwości.</p><CallToAction>Sprawdź, kogo możesz poznać</CallToAction><span className="final-note"><Check size={14} /> Ty decydujesz, co dalej.</span></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-top"><a href={destination} className="brand"><span className="brand-symbol"><Heart size={20} /></span>Luv-ver<span className="brand-dot">.</span></a><p>Nowe znajomości zaczynają się od cześć.</p><span className="footer-age">18+</span></div><div className="footer-bottom"><span>© 2026 Luv-ver. Strona promocyjna.</span><p>Zdjęcie ilustracyjne wygenerowane z pomocą AI. Przyciski prowadzą do zewnętrznego serwisu. Jego regulamin, polityka prywatności i warunki płatności obowiązują po przejściu.</p></div></footer>
    <div className="mobile-sticky"><CallToAction>Poznaj kogoś nowego</CallToAction><span>Dla osób pełnoletnich · Ty decydujesz</span></div>
  </div>;
}
