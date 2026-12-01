import type { ICart } from "./Cart";
import type { IStagingArea } from "./StagingArea";

/**
 * Represents a user account
 */
export interface IAccount {
    /** The id of the user */
    id         : number;
    /** The email of the user */
    email      : string;
    /** The user's staging area */
    stagingArea: IStagingArea;
    /** The user's cart */
    cart       : ICart;
}