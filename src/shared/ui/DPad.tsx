import type { ReactNode } from "react"
import "./DPad.css"

function DPad({ left, right }: { left: ReactNode; right: ReactNode }) {
    return (
        <div className="dpad">
            <span className="dpad-up" aria-hidden="true" />
            <div className="dpad-left">{left}</div>
            <span className="dpad-center" aria-hidden="true" />
            <div className="dpad-right">{right}</div>
            <span className="dpad-down" aria-hidden="true" />
        </div>
    )
}

export default DPad
