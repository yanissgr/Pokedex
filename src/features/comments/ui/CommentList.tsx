import { useComments } from "../model/useComments"
import "./Comments.css"

function CommentList({ pokemonId }: { pokemonId: number }) {
    const { comments } = useComments(pokemonId)

    return (
        <section className="comment-list" aria-labelledby="comments-title">
            <h2 id="comments-title">Notes du dresseur ({comments.length})</h2>
            <ul>
                {comments.length === 0 && <li className="comment-empty">Aucune note pour l'instant.</li>}
                {comments.map(comment => (
                    <li key={comment.id}>
                        <time dateTime={comment.date}>
                            {new Date(comment.date).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
                        </time>
                        <p>{comment.text}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default CommentList
