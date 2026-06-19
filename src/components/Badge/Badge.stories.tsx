import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    children: 'Label',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error', 'info'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: 'In Stock', variant: 'default' },
}

export const Success: Story = {
  args: { children: 'Order Shipped', variant: 'success' },
}

export const Warning: Story = {
  args: { children: 'Low Stock', variant: 'warning' },
}

export const Error: Story = {
  args: { children: 'Out of Stock', variant: 'error' },
}

export const Info: Story = {
  args: { children: 'New Arrival', variant: 'info' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge variant="default">In Stock</Badge>
      <Badge variant="success">Order Shipped</Badge>
      <Badge variant="warning">Low Stock</Badge>
      <Badge variant="error">Out of Stock</Badge>
      <Badge variant="info">New Arrival</Badge>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2 p-4">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
    </div>
  ),
}
