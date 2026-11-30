import type { Pokemon } from "../model/types"
import { translateStat } from "../lib/translations"
import "./StatKeys.css"

const MAX_STAT = 255

function StatKeys({ stats, count = 10 }: { stats: Pokemon["stats"]; count?: number }) {
    const total = stats.reduce((sum, { base_stat }) => sum + base_stat, 0)
    const items = [
        ...stats.map(({ stat, base_stat }) => ({ label: translateStat(stat.name), value: base_stat, ratio: base_stat / MAX_STAT })),
        { label: "Total", value: total, ratio: total / (MAX_STAT * stats.length) },
    ]

    return (
        <dl className="stat-keys" aria-label="Statistiques">
            {items.map(({ label, value, ratio }) => (
                <div className="blue-key stat-key" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                    <span className="stat-bar" aria-hidden="true">
                        <span style={{ width: `${Math.min(100, ratio * 100)}%` }} />
                    </span>
                </div>
            ))}
            {Array.from({ length: Math.max(0, count - items.length) }, (_, index) => (
                <span className="blue-key" key={index} aria-hidden="true" />
            ))}
        </dl>
    )
}

export default StatKeys
