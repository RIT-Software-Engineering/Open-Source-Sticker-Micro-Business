import type { TypeSplat } from "../Types";
import { RandomPick } from "../Utility";
import type { ITag } from "./Tag";

/**
 * Represents a sticker
 */
export type ISticker = {
    /** The name of the sticker */
    name           : string;
    /** A description of the sticker */
    description    : string;
    /** The width of the sticker */
    physicalWidth  : number;
    /** The height of the sticker */
    physicalHeight : number;
    /** The border thickness of the sticker */
    borderThickness: number;
    /** The id of the sticker */
    id             : number;
    /** A url that points to the sticker image */
    designPath     : string;
    /** Tags for the sticker */
    tags           : ITag[];
    /** Is the sticker visible? */
    displayed      : boolean;
};

export type ILocalSticker = TypeSplat<ISticker, {designPath: File | ISticker["designPath"]}>;

/**
 * Represents a sticker instance
 */
export interface IStickerItem {
    /** The id of the instance (remote) */
    // id            : number;
    /** How many stickers */
    quantity      : number;
    /** The actual sticker */
    sticker       : ISticker;
}

/**
 * Get an example sticker  
 * Testing utility
 * 
 * @param [base={}] Fill data
 */
export function GetExampleSticker(base: Partial<Readonly<ISticker>> = {}): ISticker {
    const id = base.id ?? -1;
    return {
        id,
        designPath: "https://dev.w3.org/SVG/tools/svgweb/samples/svg-files/" + RandomPick(["penrose-tiling", "python", "alphachannel", "caution", "compass", "couch"]) + ".svg",
        name: "Example Sticker" + (id != -1 ? ` ${id}` : ""),
        description: "This is an example sticker!",
        physicalHeight: Math.random() * 10,
        physicalWidth: Math.random() * 10,
        tags: [],
        borderThickness: Math.random() * 10,
        displayed: true,
        ...base
    };
}

/**
 * Get an empty sticker
 */
export function GetEmptySticker(): ILocalSticker {
    return {
        designPath: new File([], ""),
        name: "",
        description: "",
        physicalHeight: 0,
        physicalWidth: 0,
        borderThickness: 0,
        tags: [],
        displayed: true,
        id: -1
    };
}