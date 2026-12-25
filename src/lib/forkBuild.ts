// Set by the fork's Docker workflow. Keep the server version used for updates unchanged.
export const forkBuild = process.env.NEXT_PUBLIC_FORK_BUILD
const builtAt = Date.parse(process.env.NEXT_PUBLIC_FORK_BUILT_AT ?? '')
export const forkBuildDate = Number.isFinite(builtAt) ? new Date(builtAt) : null
