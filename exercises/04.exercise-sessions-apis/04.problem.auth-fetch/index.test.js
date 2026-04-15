import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('fetchCredentialsMode', () => {
	assert.strictEqual(answers.fetchCredentialsMode, 'include',
		"Sends cookies on same-site API calls.",
	)
})
