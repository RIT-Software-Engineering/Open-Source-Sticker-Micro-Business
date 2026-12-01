import type { ISheetItem } from "./Sheet";

/**
 * Represents an order
 */
export interface IOrder {
    /** The id of the order */
    id                : number;
    /** The id of the customer who placed the order */
    customerId        : number;
    /** The time the order was placed */
    placementTimestamp: string;
    /** The status of the order */
    status            : string;
    /** The items in the order */
    items             : ISheetItem[];
}

/**
 * The statuses an order can be in
 */
export type EOrderStatus =
    "SUBMITTED"   |
    "ACCEPTED"    |
    "DENIED"      |
    "IN_PROGRESS" |
    "PRINTED"     |
    "SHIPPED"     |
    "CANCELED"

/**
 * Get an example order  
 * Testing utility
 * 
 * @param [base={}] Fill data
 */
export function GetExampleOrder(base: Partial<Readonly<IOrder>> = {}): IOrder {
    return {
        id: -1,
        customerId: -1,
        items: [],
        placementTimestamp: new Date(Date.now()).toISOString(),
        status: "SUBMITTED",
        ...base
    };
}