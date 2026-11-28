import { JSDOM } from 'jsdom'

import type { SourceGetter } from '../model'

const _: SourceGetter = async () => {
  const source =
    'https://alvin9999.com/v2ray%e5%85%8d%e8%b4%b9%e8%b4%a6%e5%8f%b7/'
  const res = await Bun.fetch(source, { method: 'GET' })
  if (!res.ok) throw new Error(`fail to fetch: ${res.status} ${res.statusText}`)

  const { document } = new JSDOM(await res.text()).window
  return Array.from(
    document.querySelectorAll<HTMLDivElement>('.highlight-source-shell, .highlight-source-txt')
  ).map(v => v.textContent)
}

export default _
