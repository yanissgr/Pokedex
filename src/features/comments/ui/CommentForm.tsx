import { useState } from "react"
import type { FormEvent } from "react"
import { useComments } from "../model/useComments"
import "./Comments.css"

function CommentForm({ pokemonId }: { pokemonId: number }) {
    const { addComment } = useComments(pokemonId)
    const [text, setText] = useState("")
    const [status, setStatus] = useState("")
    const [sending, setSending] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const value = text.trim()
        if (!value) return

        setSending(true)
        setStatus("")
        try {
            await addComment(value)
            setText("")
            setStatus("Commentaire envoyé.")
        } catch {
            setStatus("Échec de l'envoi, réessayez.")
        } finally {
            setSending(false)
        }
    }

    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <label htmlFor="commentaire" className="visually-hidden">Votre commentaire</label>
            <textarea id="commentaire" className="rect" value={text}
                onChange={event => setText(event.target.value)}
                placeholder="Écrire une note…" maxLength={1000} required
                aria-invalid={status.startsWith("Échec") || undefined} />
            <button type="submit" className="rect" disabled={sending || !text.trim()}>
                {sending ? "Envoi…" : "Ajouter"}
            </button>
            <p role="status" className="visually-hidden">{status}</p>
        </form>
    )
}

export default CommentForm
