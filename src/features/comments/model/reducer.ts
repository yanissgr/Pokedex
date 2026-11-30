import type { Comment, CommentsAction, CommentsState } from "./types"

export function commentsReducer(state: CommentsState, action: CommentsAction): CommentsState {
    switch (action.type) {
        case "added":
            return [action.comment, ...state]
        default:
            return state
    }
}

function isComment(value: unknown): value is Comment {
    if (!value || typeof value !== "object") return false
    const comment = value as Record<string, unknown>
    return typeof comment.id === "string"
        && typeof comment.pokemonId === "number"
        && typeof comment.text === "string"
        && typeof comment.date === "string"
        && !Number.isNaN(Date.parse(comment.date))
}

export function loadComments(storageKey: string): CommentsState {
    try {
        const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]")
        return Array.isArray(saved) ? saved.filter(isComment) : []
    } catch {
        return []
    }
}
