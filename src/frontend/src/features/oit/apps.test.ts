import { describe, expect, it } from 'vitest'
import { listApps } from './apps'

const drive = 'https://drive.example.org'
const meet = 'https://meet.example.org'

describe('listApps', () => {
  it('offers nothing without the setting', () => {
    expect(listApps(undefined)).toEqual([])
    expect(listApps({})).toEqual([])
  })

  it('offers nothing when this application is the only one', () => {
    expect(listApps({ meet })).toEqual([])
  })

  it('keeps the order of the setting', () => {
    expect(listApps({ drive, meet })).toEqual([
      { id: 'drive', url: drive },
      { id: 'meet', url: meet },
    ])
  })

  it('leaves out what is not a web address', () => {
    expect(listApps({ drive, other: 'javascript:alert(1)' })).toEqual([
      { id: 'drive', url: drive },
    ])
  })
})
