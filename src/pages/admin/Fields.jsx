import { Upload as UpIcon, X } from "lucide-react";
import api, { img } from "../../services/api";

export function Upload({ value, onChange }) {
    const send = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const fd = new FormData();
        fd.append("file", file);
        try {
            const { data } = await api.post("/upload", fd);
            onChange(data.url);
        } catch (err) {
            alert(err.response?.data?.message ?? "Falha no upload");
        }
    };

    return (
        <div className="ad-up">
            {value && <img src={img(value)} alt="" />}
            <label className="ad-btn ghost">
                <UpIcon size={16} /> Enviar foto
                <input type="file" accept="image/*" onChange={send} />
            </label>
            {value && (
                <button type="button" className="ad-btn ghost" onClick={() => onChange("")}>
                    <X size={16} /> Remover
                </button>
            )}
        </div>
    );
}

// Renderiza campos a partir da lista de configuração
export default function Fields({ fields, value, onChange }) {
    const set = (k, v) => onChange({ ...value, [k]: v });
    return fields.map((f) => (
        <label key={f.key} className={`ad-field ${f.type ?? "text"} ${f.type === "checkbox" ? "chk" : ""}`}>
            <span>{f.label}</span>
            {f.type === "textarea" ? (
                <textarea rows="4" value={value[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} />
            ) : f.type === "image" ? (
                <Upload value={value[f.key]} onChange={(u) => set(f.key, u)} />
            ) : f.type === "select" ? (
                <select value={value[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)}>
                    {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
            ) : f.type === "checkbox" ? (
                <input type="checkbox" checked={!!value[f.key]} onChange={(e) => set(f.key, e.target.checked)} />
            ) : (
                <input
                    type={f.type === "number" ? "number" : "text"} step="any"
                    value={value[f.key] ?? ""}
                    onChange={(e) => set(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)}
                />
            )}
        </label>
    ));
}