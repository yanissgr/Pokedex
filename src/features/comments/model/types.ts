export interface Comment {
    id: string
    pokemonId: number
    text: string
    date: string
}

export type CommentsState = Comment[]

export type CommentsAction = { type: "added"; comment: Comment }
