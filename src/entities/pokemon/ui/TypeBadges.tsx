import type { PokemonType } from '../model/types'
import { translateType } from '../lib/translations'
import './TypeBadges.css'

function TypeBadges({ types }: { types: PokemonType[] }) {
    return (
        <div className="types">
            {types.map(({ type }) => (
                <span key={type.name} data-type={type.name}>{translateType(type.name)}</span>
            ))}
        </div>
    )
}

export default TypeBadges
