"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Cocktails from "./components/Cocktails";
import Formats from "./components/Formats";
import { useNavMenu } from "./components/useNavMenu";

const partners = [
  { name: "Дестилерия Исперих", image: "/partners/isperih.webp" },
  { name: "Pepsi", image: "/partners/pepsi.png" },
  { name: "Ketel One", image: "/partners/ketell.png" },
  { name: "Smirnoff", image: "/partners/Smirnoff.webp" },
  { name: "Tanqueray", image: "/partners/tanqueray.png" },
  { name: "Tequila 1800", image: "/partners/tequia1800.png" },
  { name: "Johnnie Walker", image: "/partners/djoniwalker.png" },
  { name: "Talisker", image: "/partners/talisker.png" },
  { name: "Hennessy", image: "/partners/henesi.png" },
  { name: "Savortails", image: "/partners/savortails.webp" },
  { name: "Pampelle Aperitif", image: "/partners/pampelle.png" },
];

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const { isNavOpen, setIsNavOpen, headerRef } = useNavMenu();

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      reason: String(formData.get("reason") || "").trim(),
      social: String(formData.get("social") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
      lang: "bg",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error ||
            "Възникна проблем при изпращането. Моля, опитайте отново.",
        );
      }

      form.reset();
      setIsSuccessOpen(true);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Възникна проблем при изпращането. Моля, опитайте отново.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="site">
      {/* NAVIGATION */}
      <header className="navbar" ref={headerRef}>
        <a href="#about" className="nav-logo" aria-label="Balkan Sip">
          <img src="/balkan-sip-logo.png" alt="Balkan Sip" />
        </a>

        <nav
          className={`nav-links ${isNavOpen ? "nav-links-open" : ""}`}
          id="main-navigation"
          aria-label="Основна навигация"
        >
          <a href="#about" onClick={() => setIsNavOpen(false)}>
            За нас
          </a>
          <a href="#formats" onClick={() => setIsNavOpen(false)}>
            Формати
          </a>
          <a href="#menu" onClick={() => setIsNavOpen(false)}>
            Меню
          </a>
          <Link href="/news" onClick={() => setIsNavOpen(false)}>
            Новини
          </Link>
          <Link href="/v-kakvo-vyarvame" onClick={() => setIsNavOpen(false)}>
            В какво вярваме
          </Link>
          <a href="#partners" onClick={() => setIsNavOpen(false)}>
            Партньори
          </a>
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setIsNavOpen(false)}
          >
            Свържи се с нас
          </a>
        </nav>

        <div className="nav-actions">
          <div className="language-switch" aria-label="Избор на език">
            <span className="language-active" aria-current="page">
              BG
            </span>
            <span className="language-divider" aria-hidden="true">
              /
            </span>
            <a
              href="/en"
              onClick={(event) => {
                event.preventDefault();
                window.location.href = `/en${window.location.hash}`;
              }}
            >
              EN
            </a>
          </div>

          <button
            type="button"
            className={`nav-toggle ${isNavOpen ? "nav-toggle-open" : ""}`}
            aria-label={isNavOpen ? "Затвори менюто" : "Отвори менюто"}
            aria-expanded={isNavOpen}
            aria-controls="main-navigation"
            onClick={() => setIsNavOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ABOUT */}
      <section className="hero" id="about">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />

        <div className="hero-intro">
          <span>THE PEOPLE BEHIND THE SIP</span>

          <h1>
            Запознай се с хората
            <br />
            зад <strong>Balkan Sip.</strong>
          </h1>

          <p>
            Двама души, една идея и една каравана, превърната в място за
            коктейли, истории и хубави моменти.
          </p>
        </div>

        <div className="owners-layout">
          {/* OWNER LEFT */}
          <article className="owner owner-left">

            <span className="owner-role">CO-FOUNDER</span>

            <h2>Атанас Михайлов</h2>

            <p>
              Казвам се Атанас Михайлов, барман и един от създателите на мобилен
              бар „Balkan Sip“. Професионалният ми път започна през 2008 г. в
              Софийската професионална гимназия по туризъм със специалност
              „Ресторантьорство и хотелиерство“. През годините преминах през
              различни позиции в бранша, но барът винаги оставаше моето истинско
              призвание. Работата ми в ресторанта на шеф Виктор Ангелов ми
              помогна да задълбоча познанията си за класическите техники и
              винената култура. В „Beach Bar Sofia“ изградих бързина и
              постоянство, а развитието ми продължи в „Sputnik Cocktail Bar“,
              където усъвършенствах уменията си в смесването на напитки.
              По-късно като главен барман и асистент-мениджър в „SOTO Bar“
              създадох и първото си авторско коктейлно меню. Днес съм част от
              екипа на „Phi Cocktail Bar“, а заедно с мой колега превърнахме
              общата си страст в собствен проект – „Balkan Sip“.
            </p>

            <div className="owner-line" />
          </article>

          {/* CENTER IMAGE */}
          <div className="owners-photo">
            <div className="photo-frame">
              <img
                src="/founders.jpg?v=3"
                alt="Собствениците на Balkan Sip"
                className="owners-image"
              />
            </div>

            <div className="photo-tag">
              <span>EST.</span>
              <strong>2026</strong>
            </div>
          </div>

          {/* OWNER RIGHT */}
          <article className="owner owner-right">

            <span className="owner-role">CO-FOUNDER</span>

            <h2>Стефан Тодоров</h2>

            <p>
              Казвам се Стефан Тодоров, барман и собственик на мобилен бар
              "Balkan Sip". Приключението ми започна още на 16 годишна възраст
              след успешно завършен курс за "Сервитьор-барман" към "Bar Academy"
              България. Стартирах в "Sammy's Bar" като барман, а на по-късен
              етап бях бар-мениджър. Осъзнах, че страстта ми е към смесените
              напитки и продължих своето развитие в "Ristretto", където положих
              здрави основи в бранша. Надграждането ми продължи в "Legé Bar &
              Diner", което беше ключов момент за мен, защото попаднах в една
              по-динамична среда и изградих по-бърз начин на работа. Преломният
              момент в моя път е влизането ми в екипа на "Phi Cocktail Bar",
              където работя и до ден днешен. Това е мястото, в което се уча и
              надграждам с всеки изминал ден, във всяка една насока на
              барманския живот.
            </p>

            <div className="owner-line" />
          </article>
        </div>

        <a href="#story" className="scroll-indicator">
          <span>OUR STORY</span>
          <div className="scroll-line" />
        </a>
      </section>

      {/* STORY */}
      <section className="story-section" id="story">
        <div className="story-label">
          <p>OUR STORY</p>
        </div>

        <div className="story-content">
          <p className="story-kicker">FROM AN IDEA TO A CARAVAN</p>

          <h2>
            Всичко започва
            <br />с една <span>идея.</span>
          </h2>

          <div className="story-text">
            <p>
              Balkan Sip започва като желание да създадем нещо различно — място,
              което носи усещането за лято, свобода и споделени моменти.
            </p>

            <p>
              От първите скици до превръщането на караваната в истински мобилен
              бар, всяка част от проекта носи собствена история.
            </p>
          </div>

          <div className="story-coming">
            <span>Историята продължава...</span>
          </div>
        </div>
      </section>

      <Formats lang="bg" />

      <Cocktails lang="bg" />

      <section className="partners-section" id="partners">
        <div className="partners-shell">
          <div className="partners-label">
            <p>PARTNERS</p>
          </div>

          <div className="partners-content">
            <p className="partners-kicker">BRANDS WE TRUST</p>

            <h2>
              Нашите <span>партньори.</span>
            </h2>

            <p className="partners-intro">
              Работим с утвърдени брандове, които споделят нашето отношение към
              качеството, вкуса и доброто изживяване.
            </p>

            <div className="partners-grid">
              {partners.map((partner) => (
                <div className="partner-card" key={partner.name}>
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="partner-logo"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-shell">
          <div className="contact-label">
            <p>CONTACT</p>
          </div>

          <div className="contact-heading">
            <h2>
              Хайде да си <span>поговорим.</span>
            </h2>

            <p className="contact-intro">
              Планираш събитие, имаш идея за партньорство или просто искаш
              Balkan Sip да бъде част от следващия ти повод? Разкажи ни малко
              повече и ще се свържем с теб.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="fullName">Име и фамилия *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  maxLength={120}
                  placeholder="Твоето име"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Имейл *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  maxLength={200}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="company">Фирма</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  maxLength={160}
                  autoComplete="organization"
                  placeholder="Ако пишеш от името на фирма"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="reason">Повод за контакт *</label>
                <input
                  type="text"
                  id="reason"
                  name="reason"
                  maxLength={200}
                  placeholder="Събитие, партньорство, запитване..."
                  required
                />
              </div>

              <div className="contact-field contact-field-wide">
                <label htmlFor="social">Социална мрежа</label>
                <input
                  type="text"
                  id="social"
                  name="social"
                  maxLength={200}
                  placeholder="Instagram, Facebook..."
                />
              </div>
            </div>

            <div className="contact-honeypot" aria-hidden="true">

              <label htmlFor="website">Website</label>

              <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />

            </div>


            <div className="contact-field contact-message-field">
              <label htmlFor="message">Съобщение *</label>
              <textarea
                id="message"
                name="message"
                  maxLength={5000}
                placeholder="Разкажи ни какво си намислил..."
                rows={7}
                required
              />
            </div>

            {formError && (
              <p className="contact-form-error" role="alert">
                {formError}
              </p>
            )}

            <div className="contact-form-bottom">
              <p>
                С изпращането на формата се съгласяваш с нашата{" "}
                <a href="/privacy">Политика за поверителност</a>.
              </p>

              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="contact-submit-spinner"
                      aria-hidden="true"
                    />
                    Изпращане...
                  </>
                ) : (
                  <>
                    Изпрати
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <a href="#about" className="footer-logo" aria-label="Balkan Sip">
            <img src="/balkan-sip-logo.png" alt="Balkan Sip" />
          </a>

          <nav className="footer-nav" aria-label="Навигация във футъра">
            <a href="#about">За нас</a>
            <a href="#formats">Формати</a>
            <a href="#menu">Меню</a>
            <Link href="/news">Новини</Link>
            <Link href="/v-kakvo-vyarvame">В какво вярваме</Link>
            <a href="#partners">Партньори</a>
            <a href="#contact">Свържи се с нас</a>
          </nav>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p>© 2026 Balkan Sip. Всички права запазени.</p>

          <a href="/privacy" className="footer-privacy">
            Политика за поверителност
          </a>
        </div>
      </footer>

      {isSuccessOpen && (
        <div
          className="contact-success-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsSuccessOpen(false);
            }
          }}
        >
          <div className="contact-success-card">
            <button
              type="button"
              className="contact-success-close"
              aria-label="Затвори"
              onClick={() => setIsSuccessOpen(false)}
            >
              ×
            </button>

            <div className="contact-success-icon" aria-hidden="true">
              ✓
            </div>

            <span className="contact-success-eyebrow">BALKAN SIP</span>

            <h2 id="contact-success-title">
              Запитването е направено <span>успешно!</span>
            </h2>

            <p>Очаквайте отговор скоро!</p>

            <button
              type="button"
              className="contact-success-button"
              onClick={() => setIsSuccessOpen(false)}
            >
              Чудесно
            </button>
          </div>
        </div>
      )}
    </main>
  );
}