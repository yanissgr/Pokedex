import { api } from "../../../shared/api"
import type { LocalizedName, Pokemon } from "../model/types"
import { findFrenchName } from "../lib/translations"

type RawPokemon = Omit<Pokemon, "frenchName">

export async function getPokemon(path: string, signal?: AbortSignal): Promise<Pokemon> {
    const { data } = await api.get<RawPokemon>(path, { signal })
    const { data: species } = await api.get<{ names: LocalizedName[] }>(data.species.url, { signal })
    return { ...data, frenchName: findFrenchName(species.names, data.name) }
}

export async function getFrenchAbilities(pokemon: Pokemon, signal?: AbortSignal) {
    return Promise.all(pokemon.abilities.map(async ({ ability }) => {
        const { data } = await api.get<{ names: LocalizedName[] }>(ability.url, { signal })
        return findFrenchName(data.names, ability.name)
    }))
}
