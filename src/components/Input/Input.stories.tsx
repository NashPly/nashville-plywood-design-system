import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Quantity',
    placeholder: '0',
    type: 'number',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Company Name',
    placeholder: 'Nashville Plywood',
    helperText: 'As it appears on your purchase orders.',
  },
}

export const WithError: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    type: 'email',
    defaultValue: 'not-an-email',
    error: 'Please enter a valid email address.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Account Number',
    value: 'NP-00142',
    disabled: true,
    helperText: 'Contact us to update your account number.',
  },
}

export const NoLabel: Story = {
  args: {
    placeholder: 'Search products…',
  },
}
