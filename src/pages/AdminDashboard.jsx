import "./admin/admin.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    LayoutGrid, Scissors, Star, CircleHelp, Settings,
    LogOut, Bell, Search, ChevronsRight, Globe, Info,
} from "lucide-react";
import api, { img } from "../services/api";
import Overview from "./admin/Overview";
import CrudTab from "./admin/CrudTab";
import InfoTab from "./admin/InfoTab";
import { SERVICE, REVIEW, FAQ, ABOUT } from "./admin/schema";
import AboutStoryTab from "./admin/AboutStoryTab";

const MENU = [
    { key: "overview", label: "Visão geral", Icon: LayoutGrid },
    { key: "services", label: "Serviços", Icon: Scissors },
    { key: "about", label: "Sobre", Icon: Info },
    // { key: "reviews", label: "Avaliações", Icon: Star },
    // { key: "faqs", label: "Perguntas", Icon: CircleHelp },
    { key: "info", label: "Informações", Icon: Settings },
];
const VIEWS = { services: SERVICE, about: ABOUT, reviews: REVIEW, faqs: FAQ };
export default function AdminDashboard() {
    const [tab, setTab] = useState("overview");
    const [info, setInfo] = useState(null);
    const [q, setQ] = useState("");
    const nav = useNavigate();

    const loadInfo = () => api.get("/info").then((r) => setInfo(r.data));
    useEffect(() => { loadInfo(); }, []);

    const go = (t) => { setQ(""); setTab(t); };
    const logout = () => { localStorage.removeItem("token"); nav("/admin/login"); };

    const name = info?.name || "Charme";
    const today = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

    return (
        <div className="ad">
            <aside className="ad-nav">
                <div>
                    <div className="ad-logo">
                        {info?.logoUrl ? <img src={img(info.logoUrl)} alt={name} /> : <span>{name}</span>}
                    </div>
                    <nav className="ad-menu">
                        {MENU.map(({ key, label, Icon }) => (
                            <button key={key} className={`ad-mi ${tab === key ? "on" : ""}`} onClick={() => go(key)}>
                                <Icon size={24} /><span>{label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="ad-foot">
                    <button className="ad-mi" onClick={() => window.open("/", "_blank")}>
                        <Globe size={20} /><span>Ver site</span>
                    </button>
                    <button className="ad-mi ad-logout" onClick={logout}>
                        <LogOut size={20} /><span>Sair</span>
                    </button>
                    <div className="ad-profile">
                        <div className="ad-av">{name[0]}</div>
                        <div><b>{name}</b><small>Administrador</small></div>
                    </div>
                </div>
            </aside>

            <div>
                <header className="ad-head">
                    <div className="ad-hl">
                        <h1>Olá, {name}</h1>
                        <span className="ad-hdate"><ChevronsRight size={24} />{today}</span>
                    </div>
                    <div className="ad-hr">
                        <Bell size={24} />
                        <div className="ad-search">
                            <input placeholder="Buscar aqui" value={q} onChange={(e) => setQ(e.target.value)} />
                            <Search size={24} />
                        </div>
                    </div>
                </header>

                <main className="ad-main">
                    {tab === "overview" && <Overview go={go} />}
                    {tab === "info" && (
                        <>
                            <h2 className="ad-h">Informações do salão</h2>
                            <InfoTab onSaved={loadInfo} />
                        </>
                    )}
                    {tab === "about" && (
                        <>
                            <h2 className="ad-h">Sobre</h2>
                            <AboutStoryTab onSaved={loadInfo} />
                            <CrudTab key={tab} cfg={VIEWS[tab]} query={q} />
                        </>
                    )}
                    {tab !== "about" && VIEWS[tab] && <CrudTab key={tab} cfg={VIEWS[tab]} query={q} />}
                </main>
            </div>
        </div>
    );
}