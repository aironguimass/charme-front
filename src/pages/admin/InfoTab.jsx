import { useEffect, useState } from "react";
import api from "../../services/api";
import Fields from "./Fields";
import { INFO } from "./schema";

const GROUPS = [
    { title: "Identidade", keys: ["name"] },
    { title: "Contato", keys: ["whatsapp", "address", "instagram"] },
    { title: "Horário", keys: ["openingHours"] },
    { title: "Localização", keys: ["mapsEmbedUrl"] },
    { title: "Avaliações no Google", keys: ["googleRating", "googleReviewsCount", "googleReviewsUrl"] },
    { title: "Imagens", keys: ["logoUrl", "heroUrl"] },
];

const FIELD = Object.fromEntries(INFO.map((f) => [f.key, f]));

export default function InfoTab({ onSaved }) {
    const [info, setInfo] = useState(null);
    const [ok, setOk] = useState(false);

    useEffect(() => {
        api.get("/info").then((r) => setInfo(r.data));
    }, []);

    if (!info) return <p className="ad-muted">Carregando…</p>;

    const save = async (e) => {
        e.preventDefault();
        await api.put("/info", info);
        setOk(true);
        setTimeout(() => setOk(false), 2000);
        onSaved?.();
    };

    return (
        <form className="ad-info" onSubmit={save}>
            <div className="ad-info-grid">
                {GROUPS.map((g) => (
                    <section className="ad-info-card" key={g.title}>
                        <h3>{g.title}</h3>
                        <Fields
                            fields={g.keys.map((k) => FIELD[k]).filter(Boolean)}
                            value={info}
                            onChange={setInfo}
                        />
                    </section>
                ))}
            </div>
            <div className="ad-actions ad-info-actions">
                <button className="ad-btn" type="submit">Salvar</button>
                {ok && <span className="ad-ok">Salvo!</span>}
            </div>
        </form>
    );
}
