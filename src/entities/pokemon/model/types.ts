export interface PokemonType {
    type: { name: string }
}

export interface LocalizedName {
    name: string
    language: { name: string }
}

export interface Pokemon {
    id: number
    name: string
    frenchName: string
    height: number
    weight: number
    sprites: { front_default: string | null }
    species: { url: string }
    types: PokemonType[]
    abilities: { ability: { name: string; url: string } }[]
    stats: { base_stat: number; stat: { name: string } }[]
}

export interface PokemonListResponse {
    count: number
    results: { name: string; url: string }[]
}
