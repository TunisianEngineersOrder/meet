import { useTranslation } from 'react-i18next'
import { RiGridFill } from '@remixicon/react'
import { useConfig } from '@/api/useConfig'
import { Button } from '@/primitives'
import { Menu } from '@/primitives/Menu'
import { MenuList } from '@/primitives/MenuList'
import { listApps, THIS_APP } from './apps'

/** Go to the other applications. Nothing is shown unless the instance names some. */
export const AppsMenu = () => {
  const { t } = useTranslation('global', { keyPrefix: 'oitApps' })
  const { data: config } = useConfig()
  const apps = listApps(config?.oit_apps)

  if (!apps.length) return null

  // An application without a name here is shown by its identifier.
  const names: Record<string, string> = { drive: t('drive'), meet: t('meet') }

  return (
    <Menu>
      <Button
        square
        variant="secondaryText"
        aria-label={t('label')}
        tooltip={t('label')}
      >
        <RiGridFill />
      </Button>
      <MenuList
        aria-label={t('label')}
        selectedItem={THIS_APP}
        items={apps.map(({ id }) => ({ value: id, label: names[id] ?? id }))}
        onAction={(id) => {
          const app = apps.find((other) => other.id === id)
          // A new tab: leaving this one could end a call.
          if (app && id !== THIS_APP) window.open(app.url, '_blank', 'noopener')
        }}
      />
    </Menu>
  )
}
