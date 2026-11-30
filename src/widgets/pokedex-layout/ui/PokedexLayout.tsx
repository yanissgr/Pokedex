import type { ReactNode } from "react"
import MainNav from "./MainNav"
import "./PokedexLayout.css"

interface PokedexLayoutProps {
    title: string
    screen: ReactNode
    controls: ReactNode
    display: ReactNode
    keys: ReactNode
    bottom: ReactNode
    type?: string
}

function PokedexLayout({ title, screen, controls, display, keys, bottom, type }: PokedexLayoutProps) {
    return (
        <main className="pokedex" data-type={type}>
            <h1 className="visually-hidden">{title}</h1>
            <div className="panel-wrap">
                <section className="panel panel-left" aria-label="Écran principal">
                    <div className="panel-head" aria-hidden="true">
                        <span className="lens" />
                        <span className="led led-red" />
                        <span className="led led-yellow" />
                        <span className="led led-green" />
                        <span className="swipe-hint">Glissez → menu</span>
                    </div>
                    <svg className="panel-line" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                        <polyline points="0,9 34,9 44,1 100,1" />
                    </svg>
                    <div className="screen-bezel">
                        <div className="bezel-dots" aria-hidden="true"><span /><span /></div>
                        <div className="screen">{screen}</div>
                        <div className="bezel-bottom" aria-hidden="true">
                            <span className="bezel-led" />
                            <span className="speaker"><i /><i /><i /><i /></span>
                        </div>
                    </div>
                    <div className="controls">
                        <span className="round-button" aria-hidden="true" />
                        <span className="pill-buttons" aria-hidden="true">
                            <span className="pill pill-red" />
                            <span className="pill pill-blue" />
                        </span>
                        {controls}
                    </div>
                </section>
            </div>

            <span className="hinge" aria-hidden="true" />

            <div className="panel-wrap panel-wrap-right">
                <section className="panel panel-right" aria-label="Informations">
                    <svg className="panel-line panel-line-right" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                        <polyline points="0,1 58,1 68,9 100,9" />
                    </svg>
                    <div className="display">{display}</div>
                    <div className="blue-keys">{keys}</div>
                    <div className="slits" aria-hidden="true"><span /><span /></div>
                    <div className="right-row">
                        <MainNav />
                        <span className="yellow-button" aria-hidden="true" />
                    </div>
                    <div className="bottom-rects">{bottom}</div>
                </section>
            </div>
        </main>
    )
}

export default PokedexLayout
