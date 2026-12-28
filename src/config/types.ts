import type { JsonAble } from 'functional-models'
import { SecretsNamespace } from '../types.js'

export const NilSecretEntryKey = 'type' as const
export const NilSecretEntryType = 'nil-secret' as const

export enum SecretFormat {
  String = 'string',
  Json = 'json',
}

/**
 * Shape of a config placeholder replaced at globals time (`type: 'nil-secret'`).
 */
export type NilSecretEntry = Readonly<{
  type: typeof NilSecretEntryType
  /**
   * If omitted, treated as {@link SecretFormat.String}.
   */
  format?: SecretFormat
  /** Storage key path passed to the secrets manager. */
  key: string
  readonly [data: string]: JsonAble
}>

/**
 * Raw config-file type. Any value may be the resolved type or a {@link NilSecretEntry}.
 * Domain types and schemas stay on the post-globals resolved shape.
 */
export type WithSecrets<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? ReadonlyArray<WithSecrets<U>> | NilSecretEntry
    : T extends object
      ? { readonly [K in keyof T]: WithSecrets<T[K]> } | NilSecretEntry
      : T | NilSecretEntry

export type NilSecretsToReplace = Readonly<Record<string, NilSecretEntry>>

export type ConfigServices = Readonly<object>

export type ConfigServicesLayer = Readonly<{
  [SecretsNamespace.Config]: ConfigServices
}>

export type ConfigFeatures = Readonly<{
  /**
   * Walks the config tree for `type: 'nil-secret'`, loads values via {@link SecretsNamespace.Core}, and returns a new config with placeholders replaced.
   */
  replaceSecretsConfigObjects: <TConfig extends object = object>(
    rawConfig: TConfig
  ) => Promise<TConfig>
}>

export type ConfigFeaturesLayer = Readonly<{
  [SecretsNamespace.Config]: ConfigFeatures
}>
