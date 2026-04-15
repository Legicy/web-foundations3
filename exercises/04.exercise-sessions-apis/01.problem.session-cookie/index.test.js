import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('sessionCookieName', () => {
	assert.strictEqual(answers.sessionCookieName, 'session',
		"Cookie key used for the session token.",
	)
})
