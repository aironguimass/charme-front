import { useEffect, useState } from "react";
import api from "../../services/api";
import Fields from "./Fields";

const STORY_FIELDS = [
    { key: "aboutStoryTitle", label: "Título da história" },
    { key: "aboutStoryText", label: "Texto principal da história", type: "textarea" },
];

export default function AboutStoryTab({ onSaved }) {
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
        <form className="ad-card ad-form" onSubmit={save} style={{ marginBottom: 24 }}>
            
            <Fields fields={STORY_FIELDS} value={info} onChange={setInfo} />
            <div className="ad-actions">
                <button className="ad-btn" type="submit">Salvar</button>
                {ok && <span className="ad-ok">Salvo!</span>}
            </div>
        </form>
    );
}