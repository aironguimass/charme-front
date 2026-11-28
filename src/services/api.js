import axios from 'axios';

const API = import.meta.env.PROD
    ? 'https://api.charmeirene.com.br'
    : import.meta.env.VITE_API_URL || 'http://localhost:5171';

const api = axios.create({ baseURL: `${API}/api` });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});
api.interceptors.response.use(
    (r) => r,
    async (e) => {
        const c = e.config;
        // servidor acordando (Render) ou banco retomando (Azure): tenta de novo
        const acordando = !e.response || [502, 503, 504].includes(e.response.status);
        if (c && c.method === "get" && acordando && (c.__tries ?? 0) < 5) {
            c.__tries = (c.__tries ?? 0) + 1;
            await new Promise((r) => setTimeout(r, 4000));
            return api(c);
        }

        const p = location.pathname;
        if (e.response?.status === 401 && p.startsWith("/admin") && !p.includes("login")) {
            localStorage.removeItem("token");
            location.href = "/admin/login";
        }
        return Promise.reject(e);
    }
);



// Token expirado: volta pro login
api.interceptors.response.use(
    (r) => r,
    (e) => {
        const p = location.pathname;
        if (e.response?.status === 401 && p.startsWith('/admin') && !p.includes('login')) {
            localStorage.removeItem('token');
            location.href = '/admin/login';
        }
        return Promise.reject(e);
    }
);

export const imgUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${API}${url}`;
};
export const img = imgUrl;

export default api;