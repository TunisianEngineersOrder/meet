export type App = { id: string; url: string }

/** The identifier of this application in the setting. */
export const THIS_APP = 'meet'

/**
 * The applications to offer, from the `OIT_APPS` setting. Entries that are not
 * web addresses are left out, and there is nothing to offer when this
 * application is the only one.
 */
export const listApps = (setting?: Record<string, string>): App[] => {
  const apps = Object.entries(setting ?? {})
    .filter(([, url]) => /^https?:\/\//.test(url))
    .map(([id, url]) => ({ id, url }))
  return apps.some(({ id }) => id !== THIS_APP) ? apps : []
}
