/**
 * Represents a category
 */
export type ICategory = {
    /** The id of the category */
    id: number;
    /** The name of the category */
    name: string;
    /** THe members of the category */
    stickers: number[];
}

/**
 * Get an example sticker  
 * Testing utility
 * 
 * @param [base={}] Fill data
 */
export function GetExampleCategory(base: Partial<Readonly<ICategory>> = {}): ICategory {
    const id = base.id ?? -1;
    return {
        id: id,
        name: "Category" + (id != -1 ? ` ${id}` : ""),
        stickers: [],
        ...base
    };
}