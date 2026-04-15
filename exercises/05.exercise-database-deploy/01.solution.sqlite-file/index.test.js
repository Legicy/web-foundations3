import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('defaultDbFilename', () => {
	assert.strictEqual(answers.defaultDbFilename, 'demo.sqlite',
		"File under data/ by default.",
	)
})

test('envVarForDbPath', () => {
	assert.strictEqual(answers.envVarForDbPath, 'DB_PATH',
		"Overrides SQLite path.",
	)
})
