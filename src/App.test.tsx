import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('آکادمی مسیر', () => {
  it('داشبورد و فهرست دوره‌ها را نمایش می‌دهد', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'سلام، نگار' })).toBeInTheDocument()
    expect(screen.getAllByText('تمرکز و یادگیری مؤثر').length).toBeGreaterThan(0)
  })

  it('کاربر را به آزمون هدایت می‌کند', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ادامه دوره' }))
    fireEvent.click(screen.getByRole('button', { name: 'شروع آزمون کوتاه' }))
    expect(screen.getByRole('heading', { name: 'آزمون کوتاه' })).toBeInTheDocument()
  })
})
