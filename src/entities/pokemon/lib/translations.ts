import type { LocalizedName } from "../model/types"

const TYPES_FR: Record<string, string> = {
    normal: "Normal",
    fire: "Feu",
    water: "Eau",
    electric: "Électrik",
    grass: "Plante",
    ice: "Glace",
    fighting: "Combat",
    poison: "Poison",
    ground: "Sol",
    flying: "Vol",
    psychic: "Psy",
    bug: "Insecte",
    rock: "Roche",
    ghost: "Spectre",
    dragon: "Dragon",
    dark: "Ténèbres",
    steel: "Acier",
    fairy: "Fée",
    stellar: "Stellaire",
}

const STATS_FR: Record<string, string> = {
    hp: "PV",
    attack: "Attaque",
    defense: "Défense",
    "special-attack": "Atq. Spé.",
    "special-defense": "Déf. Spé.",
    speed: "Vitesse",
}

export function translateType(name: string) {
    return TYPES_FR[name] ?? name
}

export function translateStat(name: string) {
    return STATS_FR[name] ?? name
}

export function findFrenchName(names: LocalizedName[], fallback: string) {
    return names.find(({ language }) => language.name === "fr")?.name ?? fallback
}

export function formatMeasure(value: number, unit: string) {
    return `${(value / 10).toLocaleString("fr-FR")} ${unit}`
}
