export function formatNumber(id: number) {
    return `#${String(id).padStart(3, "0")}`
}
