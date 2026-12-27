import { useEffect } from 'react'
import { findPage, notFound } from '../data/pages.js'

const set = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)

// Keeps the browser title and description in step with the page. The first HTML already has them.
export function usePageMeta(path) {
  useEffect(() => {
    const { title, description } = findPage(path)
    document.title = title
    for (const s of ['meta[name="description"]', 'meta[property="og:description"]']) set(s, description)
    set('meta[property="og:title"]', title)
    set('meta[name="robots"]', title === notFound.title ? 'noindex' : 'index, follow')
  }, [path])
}
