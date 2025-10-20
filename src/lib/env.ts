import { z } from "zod";

/**
 * Environment variables schema using Zod validation
 *
 * Validates and provides type-safe access to environment variables.
 * Throws descriptive errors if required variables are missing or invalid.
 *
 * @example
 * ```tsx
 * import { env } from "@/lib/env";
 * console.log(env.VITE_API_URL); // Type-safe access
 * ```
 */
const envSchema = z.object({
  VITE_API_URL: z.string().url("API URL must be a valid URL"),
});

/**
 * Parses and validates environment variables
 *
 * @returns {z.infer<typeof envSchema>} Validated environment variables
 * @throws {Error} When environment validation fails
 * @private
 */
const parseEnv = () => {
  try {
    return envSchema.parse(import.meta.env);
  } catch (error) {
    console.error("❌ Environment validation failed:", error);
    throw new Error("Environment validation failed");
  }
};

/**
 * Validated environment variables with type safety
 */
export const env = parseEnv();

/**
 * Type definition for environment variables
 * @typedef {z.infer<typeof envSchema>} Env
 */
export type Env = z.infer<typeof envSchema>;
