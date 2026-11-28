import { useState } from "react";
import {
    MapPin,
    Phone,
    Clock,
    MessageCircle,
    Video,
    Copy,
    Award,
    GraduationCap,
} from "lucide-react";
import { imgUrl } from "../services/api";
import { ICONS } from "./admin/icons";

function InstaIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.88a1.13 1.13 0 1 1 0-2.25 1.13 1.13 0 0 1 0 2.25z" />
        </svg>
    );
}

const brl = (v) => Number(v).toFixed(2).replace(".", ",");

const fmtPhone = (p = "") => {
    const d = p.replace(/\D/g, "");
    const m = d.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? `+55 (${m[1]}) ${m[2]}-${m[3]}` : d ? `+${d}` : "—";
};

function Head({ n, label, title, text }) {
    return (
        <header className="sec-head">
            <small className="eyebrow">{n} · {label}</small>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
        </header>
    );
}

/* ============ 01 · NOSSOS TRABALHOS (Instagram) ============ */

export function Portfolio({ n, posts = [], info }) {
    const [shown, setShown] = useState(8);

    return (
        <section id="trabalhos" className="sec">
            <div className="sec-in">
                <Head
                    n={n}
                    label="Portfólio"
                    title="Nossos Trabalhos"
                    text="Acompanhe nossa rotina e transformações no Instagram"
                />
                {posts.length > 0 && (
                    <div className="igf-panel">
                        <div className="igf-grid">
                            {posts.slice(0, shown).map((p) => (
                                <a
                                    key={p.id}
                                    className="igf-card"
                                    href={p.link}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <div className="igf-img">
                                        <img
                                            src={p.image}
                                            alt={p.caption?.slice(0, 80) || "Publicação do Instagram"}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                        />
                                        {p.type === "VIDEO" && (
                                            <span className="igf-icon"><Video size={25} /></span>
                                        )}
                                        {p.type === "CAROUSEL_ALBUM" && (
                                            <span className="igf-icon"><Copy size={25} /></span>
                                        )}
                                        {p.caption && <span className="igf-cap">{p.caption}</span>}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                <div className="sec-cta">
                    {shown < posts.length && (
                        <button className="btn" onClick={() => setShown((s) => s + 4)}>
                            Ver mais
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}

/* ================= 02 · SERVIÇOS ================= */
export function Services({ n, services, info }) {
    const list = [...services].sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    );
    const book = (name) =>
        `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(
            `Olá! Quero agendar: ${name}`
        )}`;

    return (
        <section id="servicos" className="sec sec-soft">
            <div className="sec-in">
                <Head n={n} label="Especialidades" title="Nossos Serviços" />

                {list.length > 0 && (
                    <div className="sv-grid">
                        {list.map((s) => (
                            <article className="sv-card" key={s.id}>
                                {s.imageUrl && (
                                    <div className="sv-img-wrap">
                                        <img
                                            src={imgUrl(s.imageUrl)}
                                            alt={s.name}
                                            loading="lazy"
                                        />
                                    </div>
                                )}
                                <div className="sv-body">
                                    {s.featured && (
                                        <span className="sv-tag">★ Destaque</span>
                                    )}
                                    <h3>{s.name}</h3>
                                    {s.description && <p>{s.description}</p>}
                                    {s.features && (
                                        <ul>
                                            {(s.features || "")
                                                .split("\n")
                                                .filter(Boolean)
                                                .map((f) => (
                                                    <li key={f}>{f}</li>
                                                ))}
                                        </ul>
                                    )}
                                    <div className="sv-foot">
                                        {s.price > 0 && (
                                            <strong>
                                                A partir de R$ {brl(s.price)}
                                            </strong>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

/* ============ AVALIAÇÕES (desligada no Home.jsx) ============ */
export function Reviews({ n, reviews, info }) {
    if (!reviews.length) return null;
    return (
        <section id="avaliacoes" className="sec sec-dark">
            <div className="sec-in">
                <Head
                    n={n}
                    label="Avaliações"
                    title="Quem viveu a experiência"
                    text={`${Number(info.googleRating)
                        .toFixed(1)
                        .replace(".", ",")} ★ · ${info.googleReviewsCount} avaliações no Google`}
                />
                <div className="rv-grid">
                    {reviews.map((r) => (
                        <figure className="rv-card" key={r.id}>
                            <div className="stars">{"★".repeat(r.rating)}</div>
                            <blockquote>{r.text}</blockquote>
                            <figcaption>{r.author}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
/* ================= SOBRE ================= */

export function About({ n, info, faqs, cards = [] }) {
    // Editável no painel:
    const storyTitle =
        info.aboutStoryTitle ||
        "Uma trajetória de dedicação, ensino e cuidado com cada mulher";

    const storyText =
        info.aboutStoryText ||
        `Há mais de 30 anos, nossa fundadora Irene Caetano decidiu transformar o cuidado com o cabelo em propósito de vida. O que começou como um sonho simples se tornou uma trajetória sólida, construída com estudo, dedicação e amor pelo que faz.

Com o tempo, entendemos que o nosso trabalho não é apenas sobre cortes e tratamentos. É sobre devolver a cada cliente a confiança de se sentir bem consigo mesma.`;

    return (
        <section id="sobre" className="sec">
            <div className="sec-in">
                <Head
                    n={n}
                    label="Sobre"
                    title={`Sobre o ${info.name}, Brasília, DF`}
                />

                {/* BLOCO HISTÓRIA: TEXTO ESQUERDA + CÍRCULOS DIREITA */}
                <div className="ab-story">
                    <div className="ab-story-main">
                        <h3>{storyTitle}</h3>
                        <p className="ab-story-text">{storyText}</p>
                    </div>

                    <div className="ab-story-right">
                        <div className="ab-circle ab-circle-1">
                            <span className="ab-circle-ic">
                                <Award size={26} />
                            </span>
                            <span className="ab-circle-year">+ 30 ANOS</span>
                            <span className="ab-circle-title">de experiência</span>
                            <span className="ab-circle-sub">
                                Com cursos, treinamentos e atendimentos de beleza para o cabelo.
                            </span>
                        </div>

                        <div className="ab-circle ab-circle-2">
                            <span className="ab-circle-ic">
                                <GraduationCap size={26} />
                            </span>
                            <span className="ab-circle-year">+ 300</span>
                            <span className="ab-circle-title">alunos pelo Brasil</span>
                            <span className="ab-circle-sub">
                                Instituto Embelleze, Projeto Mulher, entre outros.
                            </span>
                        </div>
                    </div>
                </div>

                {/* 4 CARDS – continuam como já estavam */}
                {cards.length > 0 && (
                    <div className="ab-cards">
                        {cards.map((c) => {
                            const Icon = (ICONS[c.icon] ?? ICONS.Heart).C;
                            return (
                                <div className="ab-card" key={c.id}>
                                    <span className="ab-ic">
                                        <Icon size={26} />
                                    </span>
                                    <h3>{c.title}</h3>
                                    <p>{c.text}</p>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* FAQ / POR QUE ESCOLHER */}
                {faqs.length > 0 && (
                    <div className="ab-why">
                        <h3>Por que escolher o {info.name}?</h3>
                        <div className="ab-faq">
                            {faqs.map((f) => (
                                <details key={f.id}>
                                    <summary>{f.question}</summary>
                                    <p>{f.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

/* ================= RESERVAS ================= */
export function Booking({ n, info, wa }) {
    return (
        <section id="contato" className="sec sec-soft">
            <div className="sec-in">
                <Head
                    n={n}
                    label="Reservas"
                    title="Sua próxima visita"
                    text="Fale com a gente e escolha o melhor horário."
                />

                <div className="bk-cards">
                    <div className="bk-col-left">
                        <a
                            className="bk-card bk-loc"
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.address || "")}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="bk-ic"><MapPin /></span>
                            <div><h3>Localização</h3><p>{info.address || "—"}</p></div>
                        </a>

                        <a className="bk-card bk-tel" href={`tel:+${info.whatsapp}`}>
                            <span className="bk-ic"><Phone /></span>
                            <div><h3>Telefone</h3><p>{fmtPhone(info.whatsapp)}</p></div>
                        </a>

                        <div className="bk-card bk-hora">
                            <span className="bk-ic"><Clock /></span>
                            <div><h3>Horário</h3><p className="pre">{info.openingHours || "—"}</p></div>
                        </div>
                    </div>

                    <div className="bk-col-right">
                        <a
                            className="bk-card bk-insta"
                            href={`https://instagram.com/${info.instagram}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="bk-ic"><InstaIcon /></span>
                            <div><h3>Instagram</h3><p>@{info.instagram}</p></div>
                        </a>

                        <div className="bk-card cta bk-reservar">
                            <span className="bk-ic"><MessageCircle /></span>
                            <div>
                                <h3>Reservar</h3>
                                <p>Agende seu horário pelo WhatsApp.</p>
                            </div>
                            <a className="btn" href={wa} target="_blank" rel="noreferrer">
                                Reservar pelo WhatsApp
                            </a>
                        </div>
                    </div>
                </div>

                {/* NOVO: card do mapa, no final, largura total */}
                {info.mapsEmbedUrl && (
                    <div className="bk-card bk-mapa">
                        <iframe src={info.mapsEmbedUrl } loading="lazy" title="Mapa" />

                    </div>
                )}
            </div>
        </section>
    );
}