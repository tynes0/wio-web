// Never forward the CI credential to raw content or third-party download URLs.
export function githubRequestOptions(url, token = process.env.GITHUB_TOKEN) {
  const options = { signal: AbortSignal.timeout(30000) }
  if (token && new URL(url).origin === 'https://api.github.com') {
    options.headers = { Authorization: `Bearer ${token}` }
  }
  return options
}
