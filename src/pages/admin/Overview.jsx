import { useEffect, useState } from "react";
import {
    Award, Target, Pencil, ArrowUpRight, ChevronLeft, ChevronRight,
    Scissors, Images, Image as ImageIcon, Phone, MapPin, ArrowUp, ArrowDown,
} from "lucide-react";
import api, { img } from "../../services/api";
import { money } from "./schema";

// Medidor semicircular (nota 0–5)
function Gauge({ value, max = 5 }) {
    const pct = Math.min(100, (value / max) * 100);
    const arc = "M10 64 A54 54 0 0 1 118 64";
    return (
        <svg viewBox="0 0 128 72" width="128" height="72">
            <path d={arc} fill="none" stroke="#E6DCCB" strokeWidth="12" strokeLinecap="round" />
            <path d={arc} fill="none" stroke="#3D3229" strokeWidth="12" strokeLinecap="round"
                pathLength="100" strokeDasharray={`${pct} 100`} />
            <g transform={`rotate(${-90 + pct * 1.8} 64 64)`}>
                <line x1="64" y1="64" x2="64" y2="26" stroke="#3D3229" strokeWidth="3" strokeLinecap="round" />
            </g>
            <circle cx="64" cy="64" r="6" fill="#3D3229" />
        </svg>
    );
}

export default function Overview({ go }) {
    const [d, setD] = useState(null);
    const [i, setI] = useState(0);
    const [tab, setTab] = useState("all");

    useEffect(() => {
        Promise.all([
            api.get("/info"), api.get("/services/all"), api.get("/testimonials"),
            api.get("/faqs"), api.get("/about-cards"),
            api.get("/instagram").catch(() => ({ data: [] })),
        ]).then(([a, b, e, f, c, ig]) =>
            setD({ info: a.data, services: b.data, reviews: e.data, faqs: f.data, cards: c.data, ig: ig.data }));
    }, []);

    if (!d) return <p className="ad-muted">Carregando…</p>;
    const { info, services, reviews, faqs, cards, ig } = d;

    const n = services.length;
    const cur = n ? services[i % n] : null;
    const rating = Number(info.googleRating).toFixed(1).replace(".", ",");

    const recent = [...services]
        .sort((a, b) => b.id - a.id)
        .filter((s) => tab === "all" || (tab === "on" ? s.active : !s.active))
        .slice(0, 5);

    const bars = services.slice(0, 7);
    const max = Math.max(1, ...bars.map((b) => Number(b.price)));
    const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => Math.round(max * f));

    const checks = [
        { label: "Logo", ok: !!info.logoUrl, tab: "info", Icon: ImageIcon },
        { label: "Foto principal", ok: !!info.heroUrl, tab: "info", Icon: ImageIcon },
        { label: "Contato", ok: !!(info.whatsapp && info.address), tab: "info", Icon: Phone },
        { label: "Mapa", ok: !!info.mapsEmbedUrl, tab: "info", Icon: MapPin },
        { label: "Serviços", ok: n > 0, tab: "services", Icon: Scissors },
        { label: "Instagram", ok: ig.length > 0, tab: null, Icon: Images, hint: "Falta o token" },
    ];
    const done = checks.filter((c) => c.ok).length;

    return (
        <>
            <div className="ad-g3">
                {/* Serviços (estilo Total Balance) */}
                <section>
                    <h2 className="ad-h">Serviços</h2>
                    <div className="ad-card">
                        <div className="ad-ch">
                            <span className="ad-big">{n}</span>
                            <span className="ad-sm">{services.filter((s) => s.active).length} ativos</span>
                        </div>
                        <div className="ad-acc">
                            {cur ? (
                                <>
                                    <div><small>Serviço</small><strong>{cur.name}</strong><small>{cur.durationMin} min</small></div>
                                    <div className="r">
                                        <Scissors size={28} />
                                        <div className="ad-amt">
                                            <strong>{cur.price > 0 ? money(cur.price) : "—"}</strong>
                                            <button className="ad-round" onClick={() => go("services")}><ArrowUpRight size={16} /></button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div><strong>Nenhum serviço</strong><small>Cadastre o primeiro</small></div>
                            )}
                        </div>
                        <div className="ad-slide">
                            <button disabled={n < 2} onClick={() => setI((x) => (x + n - 1) % n)}><ChevronLeft size={16} /> Anterior</button>
                            <div className="ad-dots">
                                {Array.from({ length: Math.min(n, 3) }).map((_, k) => <i key={k} className={k === i % 3 ? "on" : ""} />)}
                            </div>
                            <button disabled={n < 2} onClick={() => setI((x) => (x + 1) % n)}>Próximo <ChevronRight size={16} /></button>
                        </div>
                    </div>
                </section>

                {/* Nota do Google (estilo Goals) */}
                <section>
                    <h2 className="ad-h">Avaliações</h2>
                    <div className="ad-card">
                        <div className="ad-ch">
                            <div className="ad-dl">
                                <span className="ad-big">{rating}</span>
                                <button className="ad-ic" onClick={() => go("info")} title="Editar nota"><Pencil size={16} /></button>
                            </div>
                            <span className="ad-sm">Google</span>
                        </div>
                        <div className="ad-gl">
                            <div className="ad-kvs">
                                <div className="ad-kv"><Award size={24} /><div><small>Avaliações no Google</small><b>{info.googleReviewsCount}</b></div></div>
                                <div className="ad-kv"><Target size={24} /><div><small>Depoimentos no site</small><b>{reviews.length}</b></div></div>
                            </div>
                            <div className="ad-gauge">
                                <Gauge value={Number(info.googleRating)} />
                                <div className="ad-gr"><span>0</span><b>{rating}</b><span>5</span></div>
                                <small>Nota média</small>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Atalhos (estilo Upcoming Bill) */}
                <section>
                    <h2 className="ad-h">Conteúdo</h2>
                    <div className="ad-card">
                        {[
                            ["Cards", cards.length, "Sobre", "Cards da seção Sobre", "about"],
                            ["Perguntas", faqs.length, "FAQ", "Perguntas frequentes", "faqs"],
                        ].map(([lbl, count, title, sub, to]) => (
                            <div className="ad-bill" key={to}>
                                <div className="ad-dl">
                                    <div className="ad-dbox"><small>{lbl}</small><b>{count}</b></div>
                                    <div className="ad-rt"><strong>{title}</strong><span>{sub}</span></div>
                                </div>
                                <button className="ad-amount" onClick={() => go(to)}>Abrir</button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="ad-g2">
                {/* Serviços recentes (estilo Recent Transaction) */}
                <section>
                    <div className="ad-h">
                        <span>Serviços recentes</span>
                        <button className="ad-link" onClick={() => go("services")}>Ver todos <ChevronRight size={16} /></button>
                    </div>
                    <div className="ad-card">
                        <div className="ad-tabs">
                            {[["all", "Todos"], ["on", "Ativos"], ["off", "Ocultos"]].map(([k, l]) => (
                                <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
                            ))}
                        </div>
                        {recent.length === 0 ? <p className="ad-muted">Nenhum serviço.</p> : recent.map((s) => (
                            <div className="ad-row" key={s.id}>
                                <div className="ad-thumb">
                                    {s.imageUrl ? <img src={img(s.imageUrl)} alt="" /> : <Scissors size={24} />}
                                </div>
                                <div className="ad-rt"><strong>{s.name}</strong><span>{s.description}</span></div>
                                <div className="ad-meta"><b>{s.price > 0 ? money(s.price) : "—"}</b><small>{s.durationMin} min</small></div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="ad-col">
                    {/* Preço dos serviços (estilo Statistics) */}
                    <section>
                        <h2 className="ad-h">Preço dos serviços</h2>
                        <div className="ad-card">
                            {bars.length === 0 ? <p className="ad-muted">Cadastre serviços para ver o gráfico.</p> : (
                                <div className="ad-chart">
                                    <div className="ad-ticks">{ticks.map((t, k) => <span key={k}>R$ {t}</span>)}</div>
                                    <div className="ad-plot">
                                        {ticks.map((_, k) => <i key={k} style={{ top: `${k * 25}%` }} />)}
                                        <div className="ad-bars">
                                            {bars.map((b) => (
                                                <div key={b.id} className="ad-bar">
                                                    <span style={{ height: `${(Number(b.price) / max) * 100}%` }} />
                                                    <em>{b.name}</em>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Checklist (estilo Expenses Breakdown) */}
                    <section>
                        <div className="ad-h">
                            <span>Checklist do site</span>
                            <small className="ad-note">{done} de {checks.length} completos</small>
                        </div>
                        <div className="ad-card ad-checks">
                            {checks.map(({ label, ok, tab: to, Icon, hint }) => (
                                <button key={label} className="ad-check" onClick={() => to && go(to)}>
                                    <div className="ad-thumb"><Icon size={24} /></div>
                                    <div className="ad-rt">
                                        <small>{label}</small>
                                        <b>{ok ? "Completo" : "Pendente"}</b>
                                        <span className={ok ? "up" : "down"}>
                                            {ok ? <ArrowUp size={14} /> : <ArrowDown size={14} />} {ok ? "OK" : hint ?? "Preencher"}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}