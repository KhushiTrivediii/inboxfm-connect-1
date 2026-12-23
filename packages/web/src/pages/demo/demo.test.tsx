import { act } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from '@/lib/theme/theme-provider'
import { mount, waitFor } from '@/test/test-utils'
import WelcomePage from '@/pages/welcome'
import DemoPage from './index'

function setInputValue({ input, value }: { input: HTMLInputElement; value: string }): void {
  const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  valueSetter?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))
}

function findButtonByText(container: ParentNode, text: string): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll('button')).find((button) =>
    button.textContent?.includes(text)
  )
}

function renderApp(initialEntries: (string | { pathname: string; state?: unknown })[]) {
  return mount(
    <ThemeProvider defaultTheme="light">
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  )
}

describe('Try Demo flow and interactive demo workspace', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
    sessionStorage.clear()
    document.body.innerHTML = ''
    global.fetch = vi.fn(() => {
      throw new Error('Demo flow must not perform any network request')
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens the Try Demo modal from /welcome, validates email, and enters the personalized demo', async () => {
    const container = renderApp(['/welcome'])

    const tryDemoButton = findButtonByText(container, 'Try Demo')
    expect(tryDemoButton).toBeDefined()

    await act(async () => {
      tryDemoButton?.click()
    })

    await waitFor(() => document.body.textContent?.includes('Experience InboxFM') === true)

    const submitButton = findButtonByText(document.body, 'Experience InboxFM')
    expect(submitButton).toBeDefined()

    // Empty email validation
    await act(async () => {
      submitButton?.click()
    })
    await waitFor(
      () => document.body.textContent?.includes('Please enter your email address to try the demo.') === true
    )

    // Invalid email validation
    const emailInput = document.body.querySelector<HTMLInputElement>('#demo-email-input')
    expect(emailInput).not.toBeNull()

    await act(async () => {
      setInputValue({ input: emailInput!, value: 'not-an-email' })
      submitButton?.click()
    })
    await waitFor(
      () => document.body.textContent?.includes('Please enter a valid email address.') === true
    )

    // Valid email enters personalized demo
    await act(async () => {
      setInputValue({ input: emailInput!, value: 'alex.demo@acme.com' })
      submitButton?.click()
    })

    await waitFor(
      () =>
        document.body.textContent?.includes(
          "Welcome to InboxFM! Here's what your workday could look like."
        ) === true,
      4000
    )

    expect(document.body.textContent).toContain('alex.demo@acme.com')
    expect(document.body.textContent).toContain('Demo mode · Sample data')
    expect(document.body.querySelector('a[href="/login"]')).not.toBeNull()
    expect(localStorage.length).toBe(0)
    expect(sessionStorage.length).toBe(0)
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('shows the email entry gate when visiting /demo directly without state', () => {
    const container = renderApp(['/demo'])

    expect(container.textContent).toContain('Explore InboxFM in seconds')
    expect(container.textContent).toContain('Experience InboxFM')
    expect(container.querySelector('a[href="/welcome"]')).not.toBeNull()
  })

  it('supports interactive audio playback, inbox replies, tasks, meetings, and app previews', async () => {
    const container = renderApp([{ pathname: '/demo', state: { email: 'maya.test@example.com' } }])

    await waitFor(
      () =>
        container.textContent?.includes(
          "Welcome to InboxFM! Here's what your workday could look like."
        ) === true,
      4000
    )

    // Play / pause audio briefing
    const playButton = container.querySelector<HTMLButtonElement>(
      'button[aria-label="Play sample audio briefing"]'
    )
    expect(playButton).not.toBeNull()

    await act(async () => {
      playButton?.click()
    })

    const pauseButton = container.querySelector<HTMLButtonElement>(
      'button[aria-label="Pause sample audio briefing"]'
    )
    expect(pauseButton).not.toBeNull()

    await act(async () => {
      pauseButton?.click()
    })
    expect(
      container.querySelector('button[aria-label="Play sample audio briefing"]')
    ).not.toBeNull()

    // Navigate to Smart Inbox and send a simulated reply
    const inboxNav = findButtonByText(container, 'Smart Inbox')
    await act(async () => {
      inboxNav?.click()
    })
    await waitFor(() => container.textContent?.includes('Suggested AI reply') === true)

    const sendReplyBtn = findButtonByText(container, 'Send sample reply')
    expect(sendReplyBtn).toBeDefined()
    await act(async () => {
      sendReplyBtn?.click()
    })
    await waitFor(() => container.textContent?.includes('Replied (demo)') === true)

    // Navigate to Tasks and add a sample task
    const tasksNav = findButtonByText(container, 'Tasks')
    await act(async () => {
      tasksNav?.click()
    })
    const taskInput = container.querySelector<HTMLInputElement>(
      'input[aria-label="Add a sample task"]'
    )
    expect(taskInput).not.toBeNull()

    await act(async () => {
      setInputValue({ input: taskInput!, value: 'Follow up with design team' })
    })
    const addTaskButton = findButtonByText(container, 'Add sample task')
    await act(async () => {
      addTaskButton?.click()
    })
    await waitFor(() => container.textContent?.includes('Follow up with design team') === true)

    // Navigate to Meetings and extract an action item to tasks
    const meetingsNav = findButtonByText(container, 'Meetings')
    await act(async () => {
      meetingsNav?.click()
    })
    const addActionButton = findButtonByText(container, 'Add to tasks')
    expect(addActionButton).toBeDefined()
    await act(async () => {
      addActionButton?.click()
    })
    await waitFor(() => container.textContent?.includes('Added to tasks') === true)

    // Navigate to Supported Apps and verify no fake connected states
    const appsNav = findButtonByText(container, 'Supported Apps')
    await act(async () => {
      appsNav?.click()
    })
    expect(container.textContent).toContain('Not connected')
    expect(container.textContent).toContain('NOT connected to any live account')

    // Exit demo returns to /welcome
    const exitButton = findButtonByText(container, 'Exit demo')
    await act(async () => {
      exitButton?.click()
    })
    await waitFor(() => container.textContent?.includes('Workflow automation built for') === true)
  })
})
