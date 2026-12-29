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

// Видео за началото: сложете файла в public/ (например /hero.mp4) и
// впишете пътя тук. Докато е празно, се показва снимката на караваната.
const HERO_VIDEO = "";
const HERO_POSTER = "/formats/caravan-night-market.jpg";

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
      phone: String(formData.get("phone") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      eventType: String(formData.get("eventType") || "").trim(),
      eventDate: String(formData.get("eventDate") || "").trim(),
      location: String(formData.get("location") || "").trim(),
      guests: String(formData.get("guests") || "").trim(),
      duration: String(formData.get("duration") || "").trim(),
      format: String(formData.get("format") || "").trim(),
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

      {/* HERO */}
      <section className="landing" aria-label="Balkan Sip">
        <div className="landing-media" aria-hidden="true">
          {HERO_VIDEO ? (
            <video
              className="landing-video"
              src={HERO_VIDEO}
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img className="landing-video" src={HERO_POSTER} alt="" />
          )}
        </div>

        <div className="landing-inner">
          <p className="landing-kicker">МОБИЛЕН БАР С БАЛКАНСКИ ДУХ</p>

          <h1>Вкусът, с който си израснал.</h1>

          <p className="landing-text">
            Караваната пристига, капакът се отваря и започваме: коктейли с
            печена чушка, самардала и пелин, домашни кордиали (сладко-кисели
            сиропи) и буркани вместо чаши. За сватби, фирмени партита и
            фестивали.
          </p>

          <div className="landing-actions">
            <a href="#contact" className="landing-primary">
              Направи запитване
            </a>
            <a href="#menu" className="landing-secondary">
              Виж менюто
            </a>
          </div>
        </div>
      </section>

      <Formats lang="bg" />

      <Cocktails lang="bg" />

      {/* STORY */}
      <section className="story-section" id="story">
        <div className="story-label">
          <p>КАК ЗАПОЧНА</p>
        </div>

        <div className="story-content">
                    <h2>
            Години зад чужди барове.
            <br />
            После една каравана.
          </h2>

          <div className="story-text">
            <p>
              Години наред правехме коктейлите на други хора. В един момент ни
              се прииска да правим нашите: с печена чушка, саламура и пелин, с
              кордиали, които варим сами, и в буркани вместо в кристални чаши.
            </p>

            <p>
              Затова направихме бар, който може да отиде навсякъде: каравана,
              портативен бар и раница с кег. Вкусовете са тези, с които сме
              израснали. Начинът, по който ги смесваме, е наш.
            </p>
          </div>

          <div className="story-coming">
            <Link href="/v-kakvo-vyarvame">В какво вярваме →</Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="hero" id="about">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />

        <div className="hero-intro">
          <span>ХОРАТА ЗАД БАРА</span>

          <h1>
            Запознай се с хората
            <br />
            зад <strong>Balkan Sip.</strong>
          </h1>

          <p>
            Двама бармани от Phi Cocktail Bar, една каравана и много буркани.
            Ето кои сме.
          </p>
        </div>

        <div className="owners-layout">
          {/* OWNER LEFT */}
          <article className="owner owner-left">

            <span className="owner-role">СЪОСНОВАТЕЛ</span>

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
              <span>ОТ</span>
              <strong>2026</strong>
            </div>
          </div>

          {/* OWNER RIGHT */}
          <article className="owner owner-right">

            <span className="owner-role">СЪОСНОВАТЕЛ</span>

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

      </section>

      <section className="partners-section" id="partners">
        <div className="partners-shell">
          <div className="partners-label">
            <p>ПАРТНЬОРИ</p>
          </div>

          <div className="partners-content">
                        <h2>
              С кого работим.
            </h2>

            <p className="partners-intro">
              Марките, с които работим на бара. От българска дестилерия до
              имена, които познаваш от всеки добър бар.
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
            <p>ЗАПИТВАНЕ</p>
          </div>

          <div className="contact-heading">
            <h2>Разкажи ни за събитието.</h2>

            <p className="contact-intro">
              Попълни какво знаеш, дори да не е всичко. Колкото повече ни
              кажеш, толкова по-точна ще е офертата. Четем всяко запитване
              сами и отговаряме лично, Наско или Стефан.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <p className="contact-step">1. За събитието</p>

            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="eventType">Какво празнувате? *</label>
                <select id="eventType" name="eventType" required defaultValue="">
                  <option value="" disabled>
                    Избери
                  </option>
                  <option>Сватба</option>
                  <option>Фирмено събитие</option>
                  <option>Рожден ден или частно парти</option>
                  <option>Фестивал или публично събитие</option>
                  <option>Друго</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="eventDate">Дата *</label>
                <input type="date" id="eventDate" name="eventDate" required />
              </div>

              <div className="contact-field">
                <label htmlFor="location">Град и място *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  maxLength={200}
                  placeholder="Например София, ресторант или двор"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="guests">Брой гости *</label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  min={1}
                  max={5000}
                  inputMode="numeric"
                  placeholder="Приблизително"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="duration">Колко часа да е барът?</label>
                <select id="duration" name="duration" defaultValue="">
                  <option value="">Още не знам</option>
                  <option>До 3 часа</option>
                  <option>3 до 5 часа</option>
                  <option>Над 5 часа</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="format">Кой формат те интересува?</label>
                <select id="format" name="format" defaultValue="">
                  <option value="">Помогнете ми да избера</option>
                  <option>Каравана бар</option>
                  <option>Портативен бар</option>
                  <option>Раница с кег</option>
                </select>
              </div>
            </div>

            <p className="contact-step">2. Как да се свържем с теб</p>

            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="fullName">Име *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Твоето име"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone">Телефон *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  maxLength={40}
                  autoComplete="tel"
                  placeholder="08..."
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
                  autoComplete="email"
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
            </div>

            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="contact-field contact-message-field">
              <label htmlFor="message">Нещо друго, което да знаем?</label>
              <textarea
                id="message"
                name="message"
                maxLength={5000}
                placeholder="Любим коктейл, безалкохолно меню, тема на събитието..."
                rows={5}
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
                    Искам оферта
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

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