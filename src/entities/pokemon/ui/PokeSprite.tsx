import "./PokeSprite.css"
import type { Pokemon } from "../model/types"
import { formatNumber } from "../lib/formatNumber"
import TypeBadges from "./TypeBadges"

function PokeSprite({ pokemon }: { pokemon: Pokemon }) {
    return (
        <div className="poke-sprite">
            <h2>{formatNumber(pokemon.id)} {pokemon.frenchName}</h2>
            {pokemon.sprites.front_default && (
                <img src={pokemon.sprites.front_default} alt={pokemon.frenchName} width="192" height="192" />
            )}
            <TypeBadges types={pokemon.types} />
        </div>
    )
}

export default PokeSprite
