import { useEffect, useState } from "react";
import api, { imgUrl } from "../services/api";
import { Portfolio, Services, Reviews, About, Booking } from "./Sections";

const SHOW_REVIEWS = false; // mude para true quando for ligar as Avaliações

function InstagramIcon() {
    return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.88a1.13 1.13 0 1 1 0-2.25 1.13 1.13 0 0 1 0 2.25z" />
        </svg>
    );
}

const CACHE_KEY = "charme:home:v1";

function lerCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch { return null; }
}

export default function Home() {
    const [ig, setIg] = useState([]);
    const [d, setD] = useState(lerCache);
    const [err, setErr] = useState("");
    const [menu, setMenu] = useState(false);

    
    useEffect(() => {
        // Instagram carrega à parte: a página não espera a Meta
        api.get("/instagram")
            .then((r) => setIg(Array.isArray(r.data) ? r.data : []))
            .catch(() => { });

        const paraEstado = (h) => ({
            info: h.info, services: h.services, reviews: h.testimonials,
            faqs: h.faqs, cards: h.aboutCards,
        });

        const cincoRequisicoes = () => Promise.all([
            api.get("/info"), api.get("/services"), api.get("/testimonials"),
            api.get("/faqs"), api.get("/about-cards"),
        ]).then(([i, s, t, f, c]) =>
            ({ info: i.data, services: s.data, reviews: t.data, faqs: f.data, cards: c.data })
        );

        // 1 request só; se o backend ainda não tiver /home, cai nas 5 antigas.
        api.get("/home")
            .then((r) => paraEstado(r.data))
            .catch(cincoRequisicoes)
            .then((dados) => {
                setD(dados);
                try { localStorage.setItem(CACHE_KEY, JSON.stringify(dados)); } catch { }
            })
            .catch((e) => { if (!lerCache()) setErr(e.message); });
    }, []);

    if (err) return <p style={{ padding: 40 }}>Erro ao carregar: {err}</p>;
    if (!d) return (
        <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
            <div>
                <p style={{ fontSize: 20, color: "var(--dark)", margin: 0 }}>Preparando tudo para você…</p>
                <p style={{ opacity: .7, fontSize: 14 }}>Na primeira visita depois de um tempo pode demorar um pouquinho.</p>
            </div>
        </div>
    );

    const { info, services, reviews, faqs, cards } = d;
    const wa = `https://wa.me/${info?.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de agendar um horário.")}`;

    return (
        <>
            
            <header className="nav">
                <button
                    className={`nav-burger ${menu ? "open" : ""}`}
                    onClick={() => setMenu((m) => !m)}
                    aria-label="Menu"
                    aria-expanded={menu}
                >
                    <span /><span /><span />
                </button>

                <img src={imgUrl(info.logoUrl)} alt={info.name} height="44" />

                <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
                    <a href="#servicos">Serviços</a>
                    <a href="#sobre">Sobre</a>
                    <a href="#trabalhos">Nossos Trabalhos</a>
                    <a href="#contato">Contato</a>
                    <a href={`https://instagram.com/${info.instagram}`} target="_blank" rel="noreferrer" className="ig-ico" aria-label="Instagram">
                        <InstagramIcon />
                        <span className="ig-text">Instagram</span>
                    </a>
                    <a className="btn sm" href={wa} target="_blank" rel="noreferrer">AGENDAR</a>
                </nav>

                <div className={`nav-overlay ${menu ? "open" : ""}`} onClick={() => setMenu(false)} />
            </header>

            
            <section className="hero" style={{ backgroundImage: `url(${imgUrl(info.heroUrl)})` }}>
                <img className="hero-img" src={imgUrl(info.heroUrl)} alt={info.name} />
                <div className="hero-side">
                    <span className="hero-line line-lg"></span>
                    <small className="hero-name">{info.name}</small>
                    <h1 className="hero-title">{info.tagline}</h1>
                    <span className="hero-line line-sm"></span>
                    <p className="hero-about pre">{info.about}</p>
                    <div>
                        <div className="row">
                            <a className="btn hero-btn" href={wa} target="_blank" rel="noreferrer">Reservar</a>
                            <a className="btn hero-ig" href={`https://instagram.com/${info.instagram}`} target="_blank" rel="noreferrer">
                                <InstagramIcon /> Instagram
                            </a>
                        </div>
                        <span className="hero-line line-lg"></span>
                    </div>
                </div>
            </section>

            
            <Portfolio n="01" posts={ig} info={info} />
            <Services n="02" services={services} info={info} />
            {SHOW_REVIEWS && <Reviews n="03" reviews={reviews} info={info} />}
            <About n={SHOW_REVIEWS ? "04" : "03"} info={info} faqs={faqs} cards={cards} />
            <Booking n={SHOW_REVIEWS ? "05" : "04"} info={info} wa={wa} />

            
            <footer className="foot">© {new Date().getFullYear()} {info.name}. Todos os direitos reservados.</footer>

            <a className="fab" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">WhatsApp</a>
        </>
    );
}