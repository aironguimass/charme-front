import {
    Heart, Users, Gem, MapPin, Sparkles, Award, ShieldCheck, Star,
    Scissors, Clock, Smile, Crown, Flower2, Palette, Sun, ThumbsUp,
} from "lucide-react";

export const ICONS = {
    Heart: { C: Heart, label: "Coração" },
    Users: { C: Users, label: "Equipe" },
    Gem: { C: Gem, label: "Diamante" },
    MapPin: { C: MapPin, label: "Localização" },
    Sparkles: { C: Sparkles, label: "Brilho" },
    Award: { C: Award, label: "Prêmio" },
    ShieldCheck: { C: ShieldCheck, label: "Segurança" },
    Star: { C: Star, label: "Estrela" },
    Scissors: { C: Scissors, label: "Tesoura" },
    Clock: { C: Clock, label: "Relógio" },
    Smile: { C: Smile, label: "Sorriso" },
    Crown: { C: Crown, label: "Coroa" },
    Flower2: { C: Flower2, label: "Flor" },
    Palette: { C: Palette, label: "Paleta" },
    Sun: { C: Sun, label: "Sol" },
    ThumbsUp: { C: ThumbsUp, label: "Aprovado" },
};

export const ICON_OPTIONS = Object.entries(ICONS).map(([value, { label }]) => ({ value, label }));