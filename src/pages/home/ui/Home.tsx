import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { formatNumber, getPokemon, PokeCard, TypeBadges } from "../../../entities/pokemon"
import type { Pokemon, PokemonListResponse } from "../../../entities/pokemon"
import { PageKeys, Pagination } from "../../../features/pagination"
import { api } from "../../../shared/api"
import { POKEMON_PER_PAGE } from "../../../shared/config"
import { PokedexLayout } from "../../../widgets/pokedex-layout"
import './Home.css'

function readPage(value: string | null) {
    const page = Number(value)
    return Number.isInteger(page) && page > 0 ? page : 1
}

function Home() {
    const [searchParams, setSearchParams] = useSearchParams()
    const page = readPage(searchParams.get("page"))
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [count, setCount] = useState(0)
    const [preview, setPreview] = useState<Pokemon | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [retry, setRetry] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        async function loadPokemons() {
            setLoading(true)
            setError("")

            try {
                const { data } = await api.get<PokemonListResponse>("", {
                    params: { offset: (page - 1) * POKEMON_PER_PAGE, limit: POKEMON_PER_PAGE },
                    signal: controller.signal,
                })

                const detailedPokemons = await Promise.all(
                    data.results.map((pokemon) => getPokemon(pokemon.url, controller.signal))
                )

                if (!controller.signal.aborted) {
                    setPokemons(detailedPokemons)
                    setCount(data.count)
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError("Erreur de chargement.")
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadPokemons()
        return () => controller.abort()
    }, [page, retry])

    const totalPages = Math.max(1, Math.ceil(count / POKEMON_PER_PAGE))
    const shown = preview && pokemons.includes(preview) ? preview : pokemons[0]

    function changePage(newPage: number) {
        setSearchParams({ page: String(newPage) })
    }

    return (
        <PokedexLayout
            title="Liste des Pokémon"
            type={shown?.types[0]?.type.name}
            screen={
                <>
                    {loading && <p className="screen-message" role="status">Chargement…</p>}
                    {error && (
                        <div className="screen-message" role="alert">
                            <p>{error}</p>
                            <button type="button" onClick={() => setRetry(retry + 1)}>
                                Réessayer
                            </button>
                        </div>
                    )}
                    {!loading && !error && (
                        <ul className="poke-list">
                            {pokemons.length === 0 && <li className="screen-message">Aucun Pokémon trouvé.</li>}
                            {pokemons.map((pokemon) => (
                                <PokeCard key={pokemon.id} pokemon={pokemon} onPreview={setPreview} />
                            ))}
                        </ul>
                    )}
                </>
            }
            controls={
                <Pagination page={page} totalPages={totalPages} onPageChange={changePage} disabled={loading} />
            }
            display={
                shown && !loading ? (
                    <div className="display-preview">
                        {shown.sprites.front_default && (
                            <img src={shown.sprites.front_default} alt="" width="96" height="96" />
                        )}
                        <div>
                            <p>{formatNumber(shown.id)}</p>
                            <p className="display-name">{shown.frenchName}</p>
                            <TypeBadges types={shown.types} />
                        </div>
                        <p className="display-hint">Survolez une carte pour l'aperçu, cliquez pour ouvrir la fiche.</p>
                    </div>
                ) : (
                    <p className="display-hint">{error ? "Pas de signal…" : "Recherche en cours…"}</p>
                )
            }
            keys={
                <PageKeys page={page} totalPages={totalPages} onPageChange={changePage} disabled={loading} />
            }
            bottom={
                <>
                    <p className="rect">{count || "…"} Pokémon</p>
                    <p className="rect">{POKEMON_PER_PAGE} par page</p>
                </>
            }
        />
    )
}

export default Home
