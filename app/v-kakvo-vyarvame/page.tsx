import type { Metadata } from "next";
import Link from "next/link";
import { NewsFooter, NewsHeader } from "../components/NewsChrome";

export const metadata: Metadata = {
  title: "В какво вярваме",
  description:
    "Вкусът, с който си израснал. Превръщаме типичните балкански вкусове в модерни смесени напитки с домашни кордиали.",
};

const flavours = [
  {
    name: "Печена чушка",
    memory:
      "Есента, когато цялото село мирише на печени чушки и лютеница.",
  },
  {
    name: "Самардала",
    memory: "Подправката, която всеки познава и обича.",
  },
  {
    name: "Сирене",
    memory: "Баницата сутрин, шопската вечер. Винаги с него.",
  },
  {
    name: "Пелин",
    memory: "Горчив и див. Рядко срещан в чаша, затова го слагаме в нашата.",
  },
];

export default function BeliefsPage() {
  return (
    <main className="news-page beliefs-page">
      <NewsHeader current="beliefs" />

      <section className="news-masthead">
        <p className="news-kicker">В КАКВО ВЯРВАМЕ</p>

        <h1>
          Балканът <span>има вкус.</span>
        </h1>

        <p className="news-intro">
          Вкусовете на България и Балканите са палитрата на балканската душа.
          Те са истински и са си наши.
        </p>
      </section>

      <section className="beliefs-body" aria-label="Палитрата">
        <ul className="beliefs-flavours">
          {flavours.map((flavour) => (
            <li key={flavour.name}>
              <h2>{flavour.name}</h2>
              <p>{flavour.memory}</p>
            </li>
          ))}
        </ul>

        <div className="beliefs-manifesto">
          <p>Това е палитрата на балканската душа.</p>
          <p>
            Ние я превръщаме в домашни кордиали (сладко-кисели сиропи) и в
            модерни смесени напитки. Опитваш и се връщаш у дома, но в чаша,
            каквато не си пил досега.
          </p>
          <p className="beliefs-slogan">
            Балкан Сип. <span>Вкусът, с който си израснал.</span>
          </p>
        </div>

        <div className="beliefs-cta">
          <p>Кой е вкусът на твоето детство?</p>
          <Link href="/#contact" className="beliefs-button">
            Разкажи ни
          </Link>
        </div>
      </section>

      <NewsFooter />
    </main>
  );
}
