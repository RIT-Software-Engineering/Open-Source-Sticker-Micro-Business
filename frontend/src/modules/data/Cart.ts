import type { ISheetItem } from "./Sheet";

/**
 * Represents a user's cart
 */
export interface ICart {
    /** The id of the cart */
    id: number;
    /** The sheets in the cart */
    sheets: ISheetItem[];
}