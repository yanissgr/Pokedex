import { NavLink, useNavigate } from "react-router-dom"
import { POKEMON_MAX_ID } from "../../../shared/config"

function MainNav() {
    const navigate = useNavigate()

    function openRandom() {
        navigate(`/pokeDetails/${Math.floor(Math.random() * POKEMON_MAX_ID) + 1}`)
    }

    return (
        <nav className="main-nav" aria-label="Menu principal">
            <NavLink to="/" end>Liste</NavLink>
            <button type="button" onClick={openRandom}>Au hasard</button>
        </nav>
    )
}

export default MainNav
