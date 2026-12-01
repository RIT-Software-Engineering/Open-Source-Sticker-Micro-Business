/**
 * Represents a category
 */
export type ICategory = {
    /** The id of the category */
    id: number;
    /** The name of the category */
    name: string;
    /** THe members of the category */
    stickers: Set<number>;
}