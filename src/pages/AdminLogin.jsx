import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./admin/admin.css";

export default function AdminLogin() {
    const [f, setF] = useState({ email: "admin@charme.com", password: "" });
    const [err, setErr] = useState("");
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post("/auth/login", f);
            localStorage.setItem("token", data.token);
            nav("/admin");
        } catch {
            setErr("E-mail ou senha inválidos");
        }
    };

    return (
        <div className="ad-loginwrap">
            <form className="ad-login ad-form" onSubmit={submit}>
                <div className="ad-login-logo">Charme<span>.admin</span></div>
                <label className="ad-field"><span>E-mail</span>
                    <input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
                </label>
                <label className="ad-field"><span>Senha</span>
                    <input type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
                </label>
                {err && <p className="ad-err">{err}</p>}
                <button className="ad-btn big">Entrar</button>
            </form>
        </div>
    );
}