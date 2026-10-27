import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, X, ImageOff } from "lucide-react";
import api, { img } from "../../services/api";
import Fields from "./Fields";

export default function CrudTab({ cfg, query = "" }) {
    const [list, setList] = useState(null);
    const [form, setForm] = useState(null);
    const [saving, setSaving] = useState(false);

    const load = () => api.get(cfg.listPath ?? cfg.endpoint).then((r) => setList(r.data));
    useEffect(() => { load(); }, []);

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            form.id
                ? await api.put(`${cfg.endpoint}/${form.id}`, form)
                : await api.post(cfg.endpoint, form);
            setForm(null);
            load();
        } catch (err) {
            alert(err.response?.data?.title ?? "Erro ao salvar");
        } finally {
            setSaving(false);
        }
    };

    const remove = async (id) => {
        if (!confirm("Remover item?")) return;
        await api.delete(`${cfg.endpoint}/${id}`);
        load();
    };

    const rows = (list ?? []).filter((it) =>
        cfg.row(it).title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <>
            <div className="ad-h">
                <span>{cfg.title}</span>
                <button className="ad-btn" onClick={() => setForm(cfg.empty)}><Plus size={16} /> Novo</button>
            </div>

            <div className="ad-card">
                {!list ? <p className="ad-muted">Carregando…</p>
                    : rows.length === 0 ? <p className="ad-muted">Nada por aqui ainda.</p>
                        : rows.map((it) => {
                            const r = cfg.row(it);
                            return (
                                <div className="ad-row" key={it.id}>
                                    <div className="ad-thumb">
                                        {r.image ? <img src={img(r.image)} alt="" /> : <ImageOff size={20} />}
                                    </div>
                                    <div className="ad-rt"><strong>{r.title}</strong><span>{r.sub}</span></div>
                                    {r.off && <em className="ad-tag">Oculto</em>}
                                    {r.meta && <div className="ad-meta"><b>{r.meta}</b>{r.meta2 && <small>{r.meta2}</small>}</div>}
                                    <button className="ad-ic" onClick={() => setForm(it)} title="Editar"><Pencil size={16} /></button>
                                    <button className="ad-ic" onClick={() => remove(it.id)} title="Excluir"><Trash2 size={16} /></button>
                                </div>
                            );
                        })}
            </div>

            {form && (
                <div className="ad-ov">
                    <form className="ad-modal ad-form" onSubmit={save}>
                        <div className="ad-mh">
                            <h3>{form.id ? "Editar" : "Novo"} · {cfg.title}</h3>
                            <button type="button" className="ad-ic" onClick={() => setForm(null)}><X size={16} /></button>
                        </div>
                        <Fields fields={cfg.fields} value={form} onChange={setForm} />
                        <div className="ad-actions">
                            <button className="ad-btn" disabled={saving}>{saving ? "Salvando…" : "Salvar"}</button>
                            <button type="button" className="ad-btn ghost" onClick={() => setForm(null)}>Cancelar</button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}