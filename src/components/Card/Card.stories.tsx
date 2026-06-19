import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardBody, CardFooter } from './Card'
import { Button } from '../Button/Button'
import { Badge } from '../Badge/Badge'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    children: 'Content',
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Simple: Story = {
  render: () => (
    <Card className="w-80">
      <CardBody>
        <p className="text-stone-700">A simple card with body content.</p>
      </CardBody>
    </Card>
  ),
}

export const WithHeader: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <h3 className="text-base font-semibold text-stone-800">Order Summary</h3>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-stone-600">
          2× 4×8 Birch Plywood (3/4")
        </p>
        <p className="mt-1 text-sm text-stone-600">
          1× 4×8 Oak Hardwood (1/2")
        </p>
      </CardBody>
    </Card>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <h3 className="text-base font-semibold text-stone-800">Birch Plywood 4×8</h3>
      </CardHeader>
      <CardBody>
        <p className="text-sm text-stone-600">
          Grade A/C Baltic Birch, 3/4" thickness. Ideal for cabinetry and furniture.
        </p>
        <p className="mt-3 text-lg font-semibold text-stone-800">$48.99 / sheet</p>
      </CardBody>
      <CardFooter className="flex items-center justify-between">
        <Badge variant="success">In Stock</Badge>
        <Button size="sm">Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
}

export const ProductCard: Story = {
  render: () => (
    <div className="flex gap-4 p-4">
      {[
        { name: 'Birch Plywood 4×8', price: '$48.99', stock: 'In Stock' as const },
        { name: 'Oak Hardwood 4×8', price: '$62.50', stock: 'Low Stock' as const },
        { name: 'Pine Boards 2×4', price: '$8.99', stock: 'In Stock' as const },
      ].map((product) => (
        <Card key={product.name} className="w-56">
          <CardBody>
            <p className="font-medium text-stone-800">{product.name}</p>
            <p className="mt-1 text-lg font-semibold text-primary">{product.price}</p>
          </CardBody>
          <CardFooter className="flex items-center justify-between">
            <Badge variant={product.stock === 'In Stock' ? 'success' : 'warning'}>
              {product.stock}
            </Badge>
            <Button size="sm">Order</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
}
