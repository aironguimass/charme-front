import { ICON_OPTIONS } from "./icons";

export const money = (v) => `R$ ${Number(v).toFixed(2).replace(".", ",")}`;

export const ABOUT = {
    title: "Cards do Sobre", endpoint: "/about-cards",
    empty: { id: 0, icon: "Heart", title: "", text: "", order: 0 },
    fields: [
        { key: "icon", label: "Ícone", type: "select", options: ICON_OPTIONS },
        { key: "title", label: "Título" },
        { key: "text", label: "Texto", type: "textarea" },
        { key: "order", label: "Ordem", type: "number" },
    ],
    row: (c) => ({ title: c.title, sub: c.text, meta: c.icon }),
};

export const INFO = [
    { key: "name", label: "Nome do salão" },
    { key: "tagline", label: "Frase principal (topo do site)" },
    { key: "about", label: "Sobre", type: "textarea" },
    { key: "whatsapp", label: "WhatsApp (5511999999999)" },
    { key: "address", label: "Endereço" },
    { key: "openingHours", label: "Horário de funcionamento", type: "textarea" },
    { key: "instagram", label: "Instagram (sem @)" },
    { key: "mapsEmbedUrl", label: "Link do mapa (src do iframe do Google Maps)" },
    { key: "googleRating", label: "Nota no Google", type: "number" },
    { key: "googleReviewsCount", label: "Nº de avaliações", type: "number" },
    { key: "googleReviewsUrl", label: "Link das avaliações" },
    { key: "logoUrl", label: "Logo", type: "image" },
    { key: "heroUrl", label: "Foto principal", type: "image" },

    
    { key: "aboutStoryTitle", label: "Título da história (Sobre)" },
    { key: "aboutStoryText", label: "Texto principal da história (Sobre)", type: "textarea" },
];

export const SERVICE = {
    title: "Serviços", endpoint: "/services", listPath: "/services/all",
    empty: { id: 0, name: "", description: "", features: "", price: 0, durationMin: 60, order: 0, active: true, featured: true, imageUrl: "" },
    fields: [
        { key: "name", label: "Nome" },
        { key: "description", label: "Descrição", type: "textarea" },
        { key: "features", label: "Destaques (um por linha)", type: "textarea" },
        { key: "price", label: "Preço (0 = não mostrar)", type: "number" },
        { key: "durationMin", label: "Duração (min)", type: "number" },
        { key: "order", label: "Ordem", type: "number" },
        { key: "active", label: "Visível no site", type: "checkbox" },
        { key: "featured", label: "Destaque", type: "checkbox" },
        { key: "imageUrl", label: "Foto", type: "image" },
    ],
    row: (s) => ({
        title: s.name, sub: s.description, image: s.imageUrl,
        meta: s.price > 0 ? money(s.price) : "—", meta2: `${s.durationMin} min`, off: !s.active,
    }),
};

export const REVIEW = {
    title: "Avaliações", endpoint: "/testimonials",
    empty: { id: 0, author: "", text: "", rating: 5, order: 0 },
    fields: [
        { key: "author", label: "Nome da cliente" },
        { key: "text", label: "Depoimento", type: "textarea" },
        { key: "rating", label: "Estrelas (1-5)", type: "number" },
        { key: "order", label: "Ordem", type: "number" },
    ],
    row: (r) => ({ title: r.author, sub: r.text, meta: "★".repeat(r.rating) }),
};

export const FAQ = {
    title: "Perguntas frequentes", endpoint: "/faqs",
    empty: { id: 0, question: "", answer: "", order: 0 },
    fields: [
        { key: "question", label: "Pergunta" },
        { key: "answer", label: "Resposta", type: "textarea" },
        { key: "order", label: "Ordem", type: "number" },
    ],
    row: (f) => ({ title: f.question, sub: f.answer }),
};