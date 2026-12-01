import { useState } from "react";
import useConfig from "../../config";
import { ServerCategories } from "./Categories";
import { ServerCore, type IServerCoreProps } from "./Core";
import { ServerStickers } from "./Stickers";

// TODO: Caching and queuing

/**
 * The server!
 */
export class Server extends ServerCore {
    /** Sticker-related endpoints */
    public readonly stickers: ServerStickers;
    /** Category-related endpoints */
    public readonly categories: ServerCategories

    constructor(core: IServerCoreProps) {
        super(core);

        this.stickers = new ServerStickers(core);
        this.categories = new ServerCategories(core);
    }
}

export function useServer(): Server {
    const config = useConfig();
    const state = useState<Server>(new Server({config}))[0];

    return state;
}