import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('tableForUserAccounts', () => {
	assert.strictEqual(answers.tableForUserAccounts, 'users',
		"Stores usernames and password hashes.",
	)
})

test('tableForSessions', () => {
	assert.strictEqual(answers.tableForSessions, 'sessions',
		"Links tokens to user ids.",
	)
})
