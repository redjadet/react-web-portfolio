import { createElement } from 'react'
import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Projects } from './Projects'
import { getMessages } from '../i18n/messages'
import { LOCALE_STORAGE_KEY } from '../i18n/locale'
import { renderWithProviders } from '../test/render'

describe('Projects', () => {
  it('keeps platform order and at most three visible actions per card', () => {
    renderWithProviders(createElement(Projects))
    const { projects } = getMessages('en')
    expect(projects.map((project) => project.id)).toEqual([
      'flutter',
      'apple',
      'android',
      'react',
    ])
    for (const project of projects) {
      const card = screen
        .getByRole('heading', { level: 3, name: project.title })
        .closest('article') as HTMLElement
      const summary = within(card).getByText('Technical Details')
      expect(summary.tagName).toBe('SUMMARY')
      const details = summary.closest('details') as HTMLElement
      const visibleLinks = within(card)
        .getAllByRole('link')
        .filter((link) => !details.contains(link))
      expect(visibleLinks.length + 1).toBeLessThanOrEqual(3)
    }
  })

  it('leads with a real Flutter app screenshot, not the counter demo', () => {
    const flutter = getMessages('en').projects[0]
    expect(flutter.title).toBe('Flutter Cross-Platform Application')
    expect(flutter.image.src).toContain('social-feed')
    expect(JSON.stringify(flutter.summary)).not.toMatch(/counter/i)
  })

  it('links reviewer paths and case-study evidence', () => {
    const [flutter, apple, android] = getMessages('en').projects
    const hrefs = (project: typeof flutter) => project.links.map((link) => link.href)
    expect(hrefs(flutter)).toContain('https://github.com/redjadet/flutter_bloc_app#reviewer-path')
    expect(hrefs(apple)).toContain('https://github.com/redjadet/super_demo_ios/blob/main/docs/portfolio.md#3-minute-path')
    expect(hrefs(apple)).toContain('https://github.com/redjadet/super_demo_ios/blob/main/docs/EVIDENCE.md#lead-case-preserve-the-latest-bookmark-intent')
    expect(hrefs(android)).toContain('https://github.com/redjadet/super_demo_android/blob/main/docs/EVIDENCE.md#lead-case-preserve-bookmark-toggles-during-refresh')
    expect(flutter.related?.href).toBe('https://github.com/redjadet/iOS_Android_Flutter_Comparison')
  })

  it('only labels dated runs as passing evidence', () => {
    for (const project of getMessages('en').projects) {
      for (const link of project.links.filter((item) => /passing|run/i.test(item.label))) {
        expect(link.label).toMatch(/\d{4}-\d{2}-\d{2}/)
      }
    }
  })

  it('opens a screenshot dialog and closes it from the keyboard-reachable button', async () => {
    const user = userEvent.setup()
    renderWithProviders(createElement(Projects))
    const { projects, a11y } = getMessages('en')
    const trigger = screen.getAllByRole('button', {
      name: a11y.enlargeImage(projects[0].image.alt),
    })[0]
    await user.click(trigger)
    const dialog = trigger.parentElement?.querySelector('dialog') as HTMLDialogElement
    expect(dialog).toHaveAttribute('open')
    await user.click(within(dialog).getByRole('button', { name: a11y.closeImage }))
    expect(dialog).not.toHaveAttribute('open')
  })

  it('shows English technical details with a note in untranslated locales', () => {
    localStorage.setItem(LOCALE_STORAGE_KEY, 'de')
    renderWithProviders(createElement(Projects))
    const { work } = getMessages('de')
    expect(screen.getAllByText(work.detailsNote).length).toBeGreaterThan(0)
    expect(document.querySelector('details [lang="en"]')).not.toBeNull()
  })
})
