import { z } from "zod/v4";
import tryParseEnv from "./try-parse-env";

import "dotenv/config";

const EnvSchema = z.object({
  NODE_ENV: z.string(),
});

export type EnvSchema = z.infer<typeof EnvSchema>;

tryParseEnv(EnvSchema);
export default EnvSchema.parse(process.env);
