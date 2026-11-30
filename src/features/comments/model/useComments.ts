import { useCallback, useContext, useMemo } from "react"
import { commentsApi } from "../../../shared/api"
import { CommentsContext } from "./context"

export function useComments(pokemonId: number) {
    const context = useContext(CommentsContext)
    if (!context) throw new Error("useComments doit être utilisé dans un CommentsProvider")
    const { comments, dispatch } = context

    const pokemonComments = useMemo(
        () => comments.filter(comment => comment.pokemonId === pokemonId),
        [comments, pokemonId]
    )

    const addComment = useCallback(async (text: string) => {
        const date = new Date().toISOString()
        await commentsApi.post("/comments", { postId: pokemonId, body: text, date })
        dispatch({ type: "added", comment: { id: crypto.randomUUID(), pokemonId, text, date } })
    }, [dispatch, pokemonId])

    return { comments: pokemonComments, addComment }
}
