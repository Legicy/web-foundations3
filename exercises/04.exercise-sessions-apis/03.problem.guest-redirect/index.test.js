import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('guestRedirectPath', () => {
	assert.strictEqual(answers.guestRedirectPath, '/login',
		"302 target for unauthenticated `/`.",
	)
})
