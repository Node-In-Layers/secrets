import { assert } from 'chai'
import { describe, it } from 'mocha'
import { schema } from '../../../src/core/config.js'
import { SecretsNamespace } from '../../../src/types.js'

describe('/src/core/config.ts', () => {
  describe('#schema', () => {
    it('should accept a config without the secrets core slice', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should accept an empty secrets core slice', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [SecretsNamespace.Core]: {},
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should accept dotenvFilePath and a secretServiceFactory function', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [SecretsNamespace.Core]: {
          dotenvFilePath: '.env.local',
          secretServiceFactory: () => ({
            getStoredSecret: async () => 'x',
            storeSecret: async () => undefined,
          }),
        },
      }
      const actual = schema.safeParse(input)
      assert.isTrue(actual.success)
    })
    it('should reject a non-string dotenvFilePath', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [SecretsNamespace.Core]: {
          dotenvFilePath: 123,
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
    it('should reject a non-function secretServiceFactory', () => {
      const input = {
        systemName: 'my-system',
        environment: 'test',
        [SecretsNamespace.Core]: {
          secretServiceFactory: 'not-a-function',
        },
      }
      const actual = schema.safeParse(input)
      assert.isFalse(actual.success)
    })
  })
})
