import { memo } from "react"
import { Link } from "react-router-dom"
import './PokeCard.css'
import type { Pokemon } from '../model/types'
import { formatNumber } from '../lib/formatNumber'
import TypeBadges from './TypeBadges'

interface PokeCardProps {
    pokemon: Pokemon
    onPreview?: (pokemon: Pokemon) => void
}

function PokeCard({ pokemon, onPreview }: PokeCardProps) {
    return (
        <li className="poke-card">
            <Link to={`/pokeDetails/${pokemon.id}`}
                onPointerEnter={() => onPreview?.(pokemon)}
                onFocus={() => onPreview?.(pokemon)}>
                <span className="poke-card-number">{formatNumber(pokemon.id)}</span>
                {pokemon.sprites.front_default && (
                    <img src={pokemon.sprites.front_default} alt="" width="96" height="96"
                        loading="lazy" decoding="async" />
                )}
                <h2>{pokemon.frenchName}</h2>
                <TypeBadges types={pokemon.types} />
            </Link>
        </li>
    )
}

export default memo(PokeCard)
