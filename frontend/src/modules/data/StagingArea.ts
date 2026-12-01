import type { ISticker } from "./Sticker";

/**
 * Represents the customer's staging area
 */
export interface IStagingArea {
    /** The id of the staging area instance */
    id: number;
    /** The currently selected stickers */
    selections: ISticker[];
}