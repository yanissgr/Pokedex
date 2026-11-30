import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { POKEMON_MAX_ID, POKEMON_PER_PAGE } from "../../../shared/config"
import { DPad } from "../../../shared/ui"
import { CommentForm, CommentList } from "../../../features/comments"
import { formatMeasure, getFrenchAbilities, getPokemon, PokeSprite, StatKeys } from "../../../entities/pokemon"
import type { Pokemon } from "../../../entities/pokemon"
import { PokedexLayout } from "../../../widgets/pokedex-layout"
import "./PokeDetails.css"

interface DetailsResult {
    id: string
    pokemon: Pokemon | null
    abilities: string[]
    error: string
}

function PokeDetails() {
    const { id = "" } = useParams()
    const [result, setResult] = useState<DetailsResult | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        getPokemon(`/${id}`, controller.signal)
            .then(async (pokemon) => {
                const abilities = await getFrenchAbilities(pokemon, controller.signal)
                setResult({ id, pokemon, abilities, error: "" })
            })
            .catch(() => {
                if (!controller.signal.aborted) setResult({ id, pokemon: null, abilities: [], error: "Erreur de chargement." })
            })

        return () => controller.abort()
    }, [id])

    const current = result?.id === id ? result : null
    const pokemon = current?.pokemon ?? null
    const numericId = Number(id)
    const listPage = Number.isInteger(numericId) && numericId > 0 ? Math.ceil(numericId / POKEMON_PER_PAGE) : 1

    return (
        <PokedexLayout
            title={pokemon ? `Fiche de ${pokemon.frenchName}` : "Fiche Pokémon"}
            type={pokemon?.types[0]?.type.name}
            screen={
                current?.error ? (
                    <p className="screen-message" role="alert">{current.error}</p>
                ) : !pokemon ? (
                    <p className="screen-message" role="status">Chargement…</p>
                ) : (
                    <PokeSprite pokemon={pokemon} />
                )
            }
            controls={
                <>
                    <p className="lcd">{pokemon ? pokemon.frenchName : "…"}</p>
                    <DPad
                        left={numericId > 1
                            ? <Link to={`/pokeDetails/${numericId - 1}`} aria-label="Pokémon précédent" />
                            : <span aria-hidden="true" />}
                        right={numericId < POKEMON_MAX_ID
                            ? <Link to={`/pokeDetails/${numericId + 1}`} aria-label="Pokémon suivant" />
                            : <span aria-hidden="true" />}
                    />
                </>
            }
            display={
                <>
                    <Link className="back-link" to={`/?page=${listPage}`}>← Retour au Pokédex</Link>
                    {pokemon && current && (
                        <>
                            <dl className="display-infos">
                                <dt>Taille</dt><dd>{formatMeasure(pokemon.height, "m")}</dd>
                                <dt>Poids</dt><dd>{formatMeasure(pokemon.weight, "kg")}</dd>
                                <dt>Talents</dt><dd>{current.abilities.join(", ")}</dd>
                            </dl>
                            <CommentList pokemonId={pokemon.id} />
                        </>
                    )}
                </>
            }
            keys={
                pokemon
                    ? <StatKeys stats={pokemon.stats} />
                    : Array.from({ length: 10 }, (_, index) => <span className="blue-key" key={index} aria-hidden="true" />)
            }
            bottom={
                pokemon
                    ? <CommentForm pokemonId={pokemon.id} />
                    : <><span className="rect" /><span className="rect" /></>
            }
        />
    )
}

export default PokeDetails
