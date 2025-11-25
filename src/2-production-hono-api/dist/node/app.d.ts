import { Hono } from 'hono';
import type { Env } from './config/index.js';
export type WorkerEnv = {
    Bindings: Env;
};
export declare function createApp(): Hono<WorkerEnv, import("hono/types").BlankSchema, "/">;
declare const _default: Hono<WorkerEnv, import("hono/types").BlankSchema, "/">;
export default _default;
//# sourceMappingURL=app.d.ts.map