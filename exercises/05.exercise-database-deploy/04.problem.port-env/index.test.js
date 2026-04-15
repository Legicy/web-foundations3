import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('portEnvVar', () => {
	assert.strictEqual(answers.portEnvVar, 'PORT',
		"Host-provided port.",
	)
})

test('defaultPortIfUnset', () => {
	assert.strictEqual(answers.defaultPortIfUnset, '3000',
		"Fallback in server.js.",
	)
})
