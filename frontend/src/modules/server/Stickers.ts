import type { ISticker } from "../data/Sticker";
import { LazyResponse } from "../Utility";
import { ServerCore, type IServerCoreProps } from "./Core";

/**
 * Manage stickers by id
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
        return LazyResponse({
            "id": id,
            "name": "My sticker",
            "description": "An example sticker",
            "designPath": "./sticker-library/stickers/mySticker.svg",
            "physicalWidth": 3.5,
            "physicalHeight": 2,
            "borderThickness": 0.125,
            "tags": [
                {
                    "id": 7,
                    "name": "animals"
                }
            ],
            displayed: true
        });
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
    constructor(core: IServerCoreProps) {
        super(core);
    }

    /**
     * Get all stickers
     * @returns 
     */
    public async Get(): Promise<ISticker[] | null> {
        console.warn("GET /stickers is unimplemented");
        return LazyResponse([
            {
                "id": 123,
                "name": "My sticker",
                "description": "An example sticker",
                "designPath": "./sticker-library/stickers/mySticker.svg",
                "physicalWidth": 3.5,
                "physicalHeight": 2,
                "borderThickness": 0.125,
                "tags": [
                    {
                        "id": 7,
                        "name": "animals"
                    }
                ],
                displayed: true
            }
        ]);
    }
}