import type { IConfig } from "../../config";
import type { ISession } from "../misc/Session";

export interface IServerCoreProps {
    /** The application configuration propagation */
    config: IConfig;
}

/**
 * The server core
 */
export abstract class ServerCore {
    protected config: Readonly<IConfig>;
    protected session: Readonly<ISession>;

    constructor({config}: IServerCoreProps) {
        this.config = config;
        this.session = {};
    }
}