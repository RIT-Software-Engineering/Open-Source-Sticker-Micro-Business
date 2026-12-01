import { GetExampleSticker, type ISticker } from "../data/Sticker";
import { LazyResponse } from "../Utility";
import { ServerCore, type IServerCoreProps } from "./Core";

/**
 * Manage a single sticker by id
 */
export class ServerStickersById extends ServerCore {
    constructor(core: IServerCoreProps) {
        super(core);
    }

    /**
     * Get a single sticker by id
     */
    public async Get(id: number): Promise<ISticker | null> {
        console.warn("GET /stickers/<id> is unimplemented");
        return LazyResponse(GetExampleSticker({id}));
    }

    /**
     * Update a single sticker by id
     */
    public async Put(id: number, data: ISticker): Promise<boolean> {
        id; data;
        console.warn("PUT /stickers/<id> is unimplemented");
        return LazyResponse(true);
    }

    /**
     * Delete a single sticker by id
     */
    public async Delete(id: number): Promise<boolean> {
        id;
        console.warn("DELETE /stickers/<id> is unimplemented");
        return LazyResponse(true);
    }
}

/**
 * Manage stickers
 */
export class ServerStickers extends ServerCore {
    public readonly byId: ServerStickersById;

    constructor(core: IServerCoreProps) {
        super(core);

        this.byId = new ServerStickersById(core);
    }

    /**
     * Get all stickers
     * @returns 
     */
    public async Get(): Promise<ISticker[] | null> {
        console.warn("GET /stickers is unimplemented");
        return LazyResponse([0, 1, 2, 3, 4, 5].map(id => GetExampleSticker({id})));
    }
}