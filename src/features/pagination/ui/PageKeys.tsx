interface PageKeysProps {
    page: number
    totalPages: number
    onPageChange: (page: number) => void
    disabled?: boolean
    count?: number
}

function PageKeys({ page, totalPages, onPageChange, disabled = false, count = 10 }: PageKeysProps) {
    const first = Math.max(1, Math.min(page - Math.floor(count / 2), totalPages - count + 1))
    const keys = Array.from({ length: count }, (_, index) => first + index)

    return keys.map((value) => value <= totalPages ? (
        <button key={value} type="button" className="blue-key"
            aria-label={`Page ${value}`} aria-current={value === page ? "page" : undefined}
            disabled={disabled} onClick={() => onPageChange(value)}>
            {value}
        </button>
    ) : (
        <span key={value} className="blue-key" aria-hidden="true" />
    ))
}

export default PageKeys
