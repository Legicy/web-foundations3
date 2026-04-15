import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('apiMePath', () => {
	assert.strictEqual(answers.apiMePath, '/api/me',
		"Path constant.",
	)
})

test('loggedOutUserValue', () => {
	assert.strictEqual(answers.loggedOutUserValue, null,
		"Use JavaScript `null` (no quotes) for the JSON `user` value when logged out.",
	)
})
