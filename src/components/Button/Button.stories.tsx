import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    children: 'Button',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: { children: 'Place Order', variant: 'primary' },
}

export const Secondary: Story = {
  args: { children: 'View Catalog', variant: 'secondary' },
}

export const Ghost: Story = {
  args: { children: 'Learn More', variant: 'ghost' },
}

export const Destructive: Story = {
  args: { children: 'Cancel Order', variant: 'destructive' },
}

export const Small: Story = {
  args: { children: 'Add to Cart', size: 'sm' },
}

export const Large: Story = {
  args: { children: 'Get a Quote', size: 'lg' },
}

export const Loading: Story = {
  args: { children: 'Processing…', loading: true },
}

export const Disabled: Story = {
  args: { children: 'Unavailable', disabled: true },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}
