import { DPad } from '../../../shared/ui'
import './Pagination.css'

interface PaginationProps {
    page: number
    totalPages: number
    onPageChange: (page: number) => void
    disabled?: boolean
}

function Pagination({ page, totalPages, onPageChange, disabled = false }: PaginationProps) {
    return (
        <nav className="pagination" aria-label="Pagination des Pokémon">
            <p className="lcd" aria-live="polite">Page {page} / {totalPages}</p>
            <DPad
                left={
                    <button type="button" aria-label="Précédent"
                        disabled={disabled || page <= 1}
                        onClick={() => onPageChange(page - 1)} />
                }
                right={
                    <button type="button" aria-label="Suivant"
                        disabled={disabled || page >= totalPages}
                        onClick={() => onPageChange(page + 1)} />
                }
            />
        </nav>
    )
}

export default Pagination
