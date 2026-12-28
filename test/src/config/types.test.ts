import { assert } from 'chai'

import {
  NilSecretEntry,
  NilSecretEntryKey,
  NilSecretEntryType,
  SecretFormat,
  WithSecrets,
} from '../../../src/config/types.js'

describe('/src/config/types.ts', () => {
  describe('#NilSecretEntryKey()', () => {
    it('should be "type"', () => {
      const input = NilSecretEntryKey
      const actual = input
      const expected = 'type'
      assert.equal(actual, expected)
    })
  })

  describe('#NilSecretEntryType()', () => {
    it('should be "nil-secret"', () => {
      const input = NilSecretEntryType
      const actual = input
      const expected = 'nil-secret'
      assert.equal(actual, expected)
    })
  })

  describe('#SecretFormat()', () => {
    it('should include String and Json formats', () => {
      const input = SecretFormat
      const actual = [input.String, input.Json]
      const expected = ['string', 'json']
      assert.deepEqual(actual, expected)
    })
  })

  describe('#WithSecrets()', () => {
    it('should allow a string field to be a resolved string', () => {
      const input: WithSecrets<Readonly<{ apiKey: string }>> = {
        apiKey: 'resolved-key',
      }
      const actual = input.apiKey
      const expected = 'resolved-key'
      assert.equal(actual, expected)
    })

    it('should allow a string field to be a nil-secret placeholder', () => {
      const placeholder: NilSecretEntry = {
        type: NilSecretEntryType,
        key: 'llm.apiKey',
      }
      const input: WithSecrets<Readonly<{ apiKey: string }>> = {
        apiKey: placeholder,
      }
      const actual = input.apiKey
      const expected = placeholder
      assert.deepEqual(actual, expected)
    })

    it('should allow a nested object to be replaced by a json nil-secret placeholder', () => {
      const placeholder: NilSecretEntry = {
        type: NilSecretEntryType,
        format: SecretFormat.Json,
        key: 'billing',
      }
      const input: WithSecrets<
        Readonly<{
          billing: Readonly<{
            invoiceCurrency: string
          }>
        }>
      > = {
        billing: placeholder,
      }
      const actual = input.billing
      const expected = placeholder
      assert.deepEqual(actual, expected)
    })

    it('should keep function values as functions', () => {
      const customLogger = () => undefined
      const input: WithSecrets<
        Readonly<{
          customLogger: () => undefined
        }>
      > = {
        customLogger,
      }
      const actual = input.customLogger
      const expected = customLogger
      assert.equal(actual, expected)
    })
  })
})
