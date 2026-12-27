// Run with: npm test
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { milestones } from '../src/data/journey.js'
import { findPage, notFound, pages } from '../src/data/pages.js'
import { filters, findProject, projects, relatedProjects } from '../src/data/projects.js'
import { views } from '../src/features/projects/shopViews.js'
import { items, splitCart } from '../src/features/projects/splitCart.js'

test('projects have unique addresses, a known status and a real picture or a cover', () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length)
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9-]+$/)
    assert.ok(['In progress', 'Finished practice', 'Concept'].includes(p.status), p.slug)
    assert.ok(p.image ? existsSync(`public${p.image}`) && p.alt : p.cover, `${p.slug} needs a picture or a cover`)
    assert.ok(filters.some(([id]) => id === p.type), p.slug)
    assert.equal(relatedProjects(p).some((r) => r.slug === p.slug), false)
  }
})

test('every filter finds something, and journey links lead to projects', () => {
  for (const [id] of filters.slice(1)) assert.ok(projects.some((p) => p.type === id), id)
  for (const m of milestones) for (const slug of m.projects) assert.ok(findProject(slug), slug)
})

test('every page has its own title and a description of a useful length', () => {
  assert.equal(new Set(pages.map((p) => p.title)).size, pages.length)
  for (const p of pages) assert.ok(p.description.length >= 50 && p.description.length <= 170, `${p.path}: ${p.description.length}`)
  assert.equal(findPage('/about/').path, '/about')
  assert.equal(findPage('/nothing'), notFound)
})

test('the cart demo splits every cart without losing a rupee', () => {
  for (let n = 0; n < 2 ** items.length; n++) {
    const cart = items.filter((_, i) => n & (1 << i)), orders = splitCart(cart.map((i) => i.id))
    const subtotal = cart.reduce((s, i) => s + i.price, 0)
    const discount = subtotal >= 1000 ? Math.round(subtotal / 10) : 0
    const delivery = subtotal && subtotal < 5000 ? 100 : 0
    assert.equal(orders.reduce((s, o) => s + o.total, 0), subtotal - discount + delivery)
    assert.equal(orders.length, new Set(cart.map((i) => i.seller)).size)
  }
})

test('My Clothing comes first, links to the live demo, and has a desktop and a phone picture of each view', () => {
  assert.equal(projects[0].slug, 'my-clothing')
  assert.equal(projects[0].live, 'https://my-clothing-demo.vercel.app')
  for (const v of views) for (const file of [v.image, v.image.replace('.webp', '-phone.webp')]) assert.ok(existsSync(`public${file}`), file)
})

test('no mobile number and no old demo link in the source', () => {
  for (const f of readdirSync('src', { recursive: true }).filter((f) => /\.jsx?$/.test(f))) assert.doesNotMatch(readFileSync(`src/${f}`, 'utf8'), /9[78]\d{8}|my-clothing1/, f)
})
