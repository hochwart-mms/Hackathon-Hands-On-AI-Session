import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import StepIndicator from './StepIndicator'

describe('StepIndicator', () => {
  it('renders all three step labels', () => {
    render(<StepIndicator currentStep={0} />)

    expect(screen.getByText('Cart')).toBeInTheDocument()
    expect(screen.getByText('Checkout')).toBeInTheDocument()
    expect(screen.getByText('Confirmation')).toBeInTheDocument()
  })

  it('marks the first step as active when currentStep is 0', () => {
    render(<StepIndicator currentStep={0} />)

    const cartStep = screen.getByText('Cart').closest('.step-item')
    expect(cartStep).toHaveClass('step-item--active')
    expect(cartStep).toHaveAttribute('aria-current', 'step')

    expect(screen.getByText('Checkout').closest('.step-item')).toHaveClass('step-item--upcoming')
    expect(screen.getByText('Confirmation').closest('.step-item')).toHaveClass('step-item--upcoming')
  })

  it('marks the second step as active when currentStep is 1', () => {
    render(<StepIndicator currentStep={1} />)

    expect(screen.getByText('Cart').closest('.step-item')).toHaveClass('step-item--completed')

    const checkoutStep = screen.getByText('Checkout').closest('.step-item')
    expect(checkoutStep).toHaveClass('step-item--active')
    expect(checkoutStep).toHaveAttribute('aria-current', 'step')

    expect(screen.getByText('Confirmation').closest('.step-item')).toHaveClass('step-item--upcoming')
  })

  it('marks the third step as active when currentStep is 2', () => {
    render(<StepIndicator currentStep={2} />)

    expect(screen.getByText('Cart').closest('.step-item')).toHaveClass('step-item--completed')
    expect(screen.getByText('Checkout').closest('.step-item')).toHaveClass('step-item--completed')

    const confirmationStep = screen.getByText('Confirmation').closest('.step-item')
    expect(confirmationStep).toHaveClass('step-item--active')
    expect(confirmationStep).toHaveAttribute('aria-current', 'step')
  })

  it('renders step numbers for non-completed steps', () => {
    render(<StepIndicator currentStep={1} />)

    const cartMarker = screen.getByText('Cart').closest('.step-item')?.querySelector('.step-marker')
    expect(cartMarker).not.toHaveTextContent('1')

    const checkoutMarker = screen.getByText('Checkout').closest('.step-item')?.querySelector('.step-marker')
    expect(checkoutMarker).toHaveTextContent('2')

    const confirmationMarker = screen.getByText('Confirmation').closest('.step-item')?.querySelector('.step-marker')
    expect(confirmationMarker).toHaveTextContent('3')
  })

  it('has proper accessibility attributes', () => {
    render(<StepIndicator currentStep={0} />)

    expect(screen.getByRole('navigation', { name: /checkout progress/i })).toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
  })
})
