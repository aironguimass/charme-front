import { useEffect, useState } from "react";
import {
    Scissors, Info, Settings, Globe, Images, CircleHelp, Star,
    ArrowUpRight, ChevronRight,
} from "lucide-react";
import api, { img } from "../../services/api";
import { money } from "./schema";

export default function Overview({ go }) {
    const [d, setD] = useState(null);

    useEffect(() => {
        Promise.all([
            api.get("/info"),
            api.get("/services/all"),
            api.get("/faqs").catch(() => ({ data: [] })),
            api.get("/about-cards").catch(() => ({ data: [] })),
        ]).then(([a, b, f, c]) =>
            setD({ info: a.data, services: b.data, faqs: f.data, cards: c.data }));
    }, []);

    if (!d) return <p className="ad-muted">Carregando…</p>;
    const { info, services, faqs, cards } = d;

    const active = services.filter((s) => s.active).length;
    const rating = Number(info.googleRating).toFixed(1).replace(".", ",");

    const stats = [
        { label: "Serviços", value: services.length, hint: `${active} ativos`, to: "services", Icon: Scissors },
        { label: "Cards do Sobre", value: cards.length, hint: "conteúdo", to: "about", Icon: Images },
        { label: "Perguntas", value: faqs.length, hint: "FAQ", to: "about", Icon: CircleHelp },
        { label: "Nota Google", value: rating, hint: `${info.googleReviewsCount} avaliações`, to: "info", Icon: Star },
    ];

    const quick = [
        { label: "Gerenciar serviços", sub: "Adicionar, editar e ocultar", to: "services", Icon: Scissors },
        { label: "Editar Sobre", sub: "História e cards", to: "about", Icon: Info },
        { label: "Informações do salão", sub: "Contato, mapa e uploads", to: "info", Icon: Settings },
    ];

    const recent = [...services].sort((a, b) => b.id - a.id).slice(0, 5);

    return (
        <>
            <div className="ad-stats">
                {stats.map(({ label, value, hint, to, Icon }) => (
                    <button key={label} className="ad-stat" onClick={() => go(to)}>
                        <span className="ad-stat-ic"><Icon size={20} /></span>
                        <span className="ad-stat-body">
                            <small>{label}</small>
                            <b>{value}</b>
                            <em>{hint}</em>
                        </span>
                        <ArrowUpRight size={16} className="ad-stat-arrow" />
                    </button>
                ))}
            </div>

            <div className="ad-g2">
                <section>
                    <div className="ad-h">
                        <span>Serviços recentes</span>
                        <button className="ad-link" onClick={() => go("services")}>
                            Ver todos <ChevronRight size={16} />
                        </button>
                    </div>
                    <div className="ad-card">
                        {recent.length === 0 ? (
                            <p className="ad-muted">Nenhum serviço cadastrado.</p>
                        ) : recent.map((s) => (
                            <div className="ad-row" key={s.id}>
                                <div className="ad-thumb">
                                    {s.imageUrl ? <img src={img(s.imageUrl)} alt="" /> : <Scissors size={24} />}
                                </div>
                                <div className="ad-rt"><strong>{s.name}</strong><span>{s.description}</span></div>
                                <div className="ad-meta">
                                    <b>{s.price > 0 ? money(s.price) : "—"}</b>
                                    <small>{s.durationMin} min</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="ad-h">Ações rápidas</h2>
                    <div className="ad-card ad-quick">
                        {quick.map(({ label, sub, to, Icon }) => (
                            <button key={to} className="ad-qitem" onClick={() => go(to)}>
                                <span className="ad-qic"><Icon size={18} /></span>
                                <span className="ad-rt"><strong>{label}</strong><span>{sub}</span></span>
                                <ChevronRight size={16} />
                            </button>
                        ))}
                        <button className="ad-qitem" onClick={() => window.open("/", "_blank")}>
                            <span className="ad-qic"><Globe size={18} /></span>
                            <span className="ad-rt"><strong>Ver site</strong><span>Abrir em nova aba</span></span>
                            <ArrowUpRight size={16} />
                        </button>
                    </div>
                </section>
            </div>
        </>
    );
}
