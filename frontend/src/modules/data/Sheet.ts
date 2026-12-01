/**
 * Represents a sheet
 */
export interface ISheet {
    /** The id of the sheet */
    id      : number;
    /** The price of the sheet */
    price   : number;
    /** The remote path to the sheet pdf */
    pdfPath : string;
    /** The remote path to the sheet hpgl */
    hpglPath: string;
    /** The width of the sheet */
    width   : number;
    /** The height of the sheet */
    height  : number;
}

/**
 * Represents the instance of a sheet
 */
export interface ISheetItem {
    /** The id of the sheet item */
    id: number;
    /** The actual sticker sheet */
    stickerSheet: ISheet;
    /** How many sheets */
    quantity: number;
}