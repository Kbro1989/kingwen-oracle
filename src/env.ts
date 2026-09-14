import { KingwenSessionDO } from "./state";

export { KingwenSessionDO };

export type Env = {
  KINGWEN_AVATAR_CACHE: KVNamespace;
  kingwen_oracle_db: D1Database;
  kingwen_oracle_assets: R2Bucket;
  KINGWEN_SESSION: DurableObjectNamespace;
  AI: Ai;
};
