import useConfig from "../../config";
import { ServerCore, type IServerCoreProps } from "./Core";
import { ServerStickers } from "./Stickers";

/**
 * The server!
 */
export class Server extends ServerCore {
    /** Sticker-related endpoints */
    public readonly stickers: ServerStickers;

    constructor(core: IServerCoreProps) {
        super(core);

        this.stickers = new ServerStickers(core);
    }
}

export function useServer(): Server {
    const config = useConfig();

    return new Server({config});
}