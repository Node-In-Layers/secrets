import { z } from 'zod'
import { SecretsNamespace } from '../types.js'

const secretsConfigSchema = z.object({
  dotenvFilePath: z.string().optional(),
  secretServiceFactory: z
    .custom<
      ((...args: never[]) => unknown) | undefined
    >(value => value === undefined || typeof value === 'function')
    .optional(),
})

/**
 * Domain config schema for {@link SecretsNamespace.Core}.
 * Validates the post-globals system config slice.
 */
export const schema = z.looseObject({
  [SecretsNamespace.Core]: secretsConfigSchema.optional(),
})
