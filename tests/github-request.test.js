import { test } from 'node:test'
import assert from 'node:assert/strict'
import { githubRequestOptions } from '../scripts/github-request.mjs'

test('authenticated GitHub API fetch uses the read-only CI token', () => {
  assert.equal(
    githubRequestOptions('https://api.github.com/repos/tynes0/wio/releases', 'test-token').headers
      .Authorization,
    'Bearer test-token',
  )
})

test('public API fetch remains possible without a token', () => {
  assert.equal(githubRequestOptions('https://api.github.com', '').headers, undefined)
})

test('credentials never reach raw content, third-party URLs or insecure API URLs', () => {
  for (const url of [
    'https://raw.githubusercontent.com/tynes0/wio/main/README.md',
    'https://example.com',
    'https://api.github.com.example.com',
    'http://api.github.com',
  ]) {
    assert.equal(githubRequestOptions(url, 'test-token').headers, undefined)
  }
})
