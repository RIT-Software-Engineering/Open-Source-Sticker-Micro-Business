import { GetExampleCategory, type ICategory } from "../data/Category";
import { LazyResponse } from "../Utility";
import { ServerCore, type IServerCoreProps } from "./Core";

/**
 * Manage a single category by id
 */
export class ServerCategoriesById extends ServerCore {
    constructor(core: IServerCoreProps) {
        super(core);
    }

    /**
     * Get a single category by id
     */
    public async Get(id: number): Promise<ICategory | null> {
        console.warn("GET /categories/<id> is unimplemented");
        return LazyResponse(GetExampleCategory({id}));
    }

    /**
     * Update a single category by id
     */
    public async Put(id: number, data: ICategory): Promise<boolean> {
        id; data;
        console.warn("PUT /categories/<id> is unimplemented");
        return LazyResponse(true);
    }
}

/**
 * Manage categories
 */
export class ServerCategories extends ServerCore {
    public readonly byId: ServerCategoriesById;

    constructor(core: IServerCoreProps) {
        super(core);

        this.byId = new ServerCategoriesById(core);
    }

    /**
     * Get all categories
     * @returns 
     */
    public async Get(): Promise<ICategory[] | null> {
        console.warn("GET /categories is unimplemented");
        return LazyResponse([
            {id: 0, name: "Collection A", stickers: [0, 1, 2]},
            {id: 1, name: "Collection B", stickers: [3, 4, 5]}
        ], 1000);
    }

    /**
     * Create a category
     * @returns 
     */
    public async Post(data: ICategory): Promise<boolean> {
        data;
        console.warn("POST /categories is unimplemented");
        return LazyResponse(true);
    }
}