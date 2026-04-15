import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('ephemeralPhrase', () => {
	assert.strictEqual(answers.ephemeralPhrase, 'lost',
		"Without a persistent disk, SQLite and uploads do not survive restarts.",
	)
})
