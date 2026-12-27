import type { Product, ProductCategory } from '../types/product'
import type { Order, OrderStatus } from '../types/order'
import type { Customer } from '../types/customer'
import type { DashboardStats, MonthlyStat } from '../types/dashboard'
import { lsGet, lsSet } from './localStorage'

const firstNames = [
  'Leila', 'Nika', 'Theo', 'Maya', 'Leo', 'Sofia', 'Amir', 'Aria',
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Susan', 'Richard', 'Jessica', 'Joseph', 'Sarah',
  'Thomas', 'Karen', 'Charles', 'Lisa', 'Emma', 'Noah', 'Olivia', 'Liam',
  'Sophia', 'Mason', 'Ava', 'Ethan', 'Isabella', 'Lucas',
]
const lastNames = [
  'Nazari', 'Kim', 'Rivera', 'Costa', 'Patel', 'Chen', 'Rossi', 'Park',
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Wilson', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin',
  'Thompson', 'Young', 'Robinson', 'Lewis', 'Walker', 'Hall', 'Allen', 'King',
  'Wright', 'Scott', 'Green', 'Baker', 'Adams', 'Nelson',
]

const productData: Array<{ name: string; category: ProductCategory; priceRange: [number, number]; description: string }> = [
  { name: 'Pocket Photo Printer', category: 'Electronics', priceRange: [89, 129], description: 'Print wallet-size photos directly from your phone.' },
  { name: 'Canvas Field Jacket', category: 'Clothing', priceRange: [68, 98], description: 'Midweight cotton canvas with four patch pockets.' },
  { name: 'Pistachio Granola', category: 'Food', priceRange: [9, 15], description: 'Toasted oats with pistachios and dried cherries, 400 g.' },
  { name: 'Urban Sketching Guide', category: 'Books', priceRange: [18, 28], description: 'Illustrated exercises in perspective and watercolor.' },
  { name: 'Oak Reading Lamp', category: 'Home', priceRange: [45, 85], description: 'Dimmable desk lamp with a solid oak base.' },
  { name: 'Trail Running Vest', category: 'Sports', priceRange: [55, 95], description: 'Lightweight 5 L vest with two soft flasks.' },
  { name: 'Rosewater Cleanser', category: 'Beauty', priceRange: [14, 24], description: 'Gentle daily gel cleanser, 150 ml.' },
  { name: 'Wooden Marble Run', category: 'Toys', priceRange: [32, 54], description: 'Build winding tracks with 48 modular pieces.' },
  { name: 'Wireless Headphones Pro', category: 'Electronics', priceRange: [79, 299], description: 'Premium wireless headphones with active noise cancellation.' },
  { name: 'Smart Watch Series X', category: 'Electronics', priceRange: [199, 499], description: 'Advanced smartwatch with health tracking and GPS.' },
  { name: '4K Gaming Monitor', category: 'Electronics', priceRange: [299, 799], description: 'Ultra-sharp 4K display with 144Hz refresh rate.' },
  { name: 'Mechanical Keyboard RGB', category: 'Electronics', priceRange: [89, 249], description: 'Tactile mechanical switches with customizable RGB lighting.' },
  { name: 'Portable Bluetooth Speaker', category: 'Electronics', priceRange: [49, 149], description: 'Waterproof speaker with 24-hour battery life.' },
  { name: 'USB-C Hub 7-in-1', category: 'Electronics', priceRange: [39, 89], description: 'Expand your laptop ports with 7 connections.' },
  { name: 'Men\'s Running Shoes', category: 'Sports', priceRange: [59, 179], description: 'Lightweight and breathable shoes for long-distance running.' },
  { name: 'Yoga Mat Premium', category: 'Sports', priceRange: [29, 89], description: 'Extra thick non-slip yoga mat with carrying strap.' },
  { name: 'Resistance Band Set', category: 'Sports', priceRange: [19, 49], description: 'Set of 5 resistance bands for full-body workouts.' },
  { name: 'Protein Shaker Bottle', category: 'Sports', priceRange: [12, 35], description: 'BPA-free shaker with mixing ball, 700ml capacity.' },
  { name: 'Classic Denim Jacket', category: 'Clothing', priceRange: [59, 159], description: 'Timeless denim jacket, slim fit, multiple washes available.' },
  { name: 'Merino Wool Sweater', category: 'Clothing', priceRange: [79, 199], description: 'Soft and warm merino wool sweater for all seasons.' },
  { name: 'Slim Fit Chinos', category: 'Clothing', priceRange: [45, 99], description: 'Versatile slim-fit chinos in multiple colors.' },
  { name: 'Cotton T-Shirt 3-Pack', category: 'Clothing', priceRange: [29, 59], description: 'Essential crew-neck tees in classic colors.' },
  { name: 'Leather Belt', category: 'Clothing', priceRange: [25, 79], description: 'Genuine leather belt with classic silver buckle.' },
  { name: 'Organic Green Tea', category: 'Food', priceRange: [12, 35], description: 'Premium organic green tea leaves from Japan.' },
  { name: 'Dark Chocolate Box', category: 'Food', priceRange: [18, 55], description: 'Assorted artisan dark chocolates, 70% cacao.' },
  { name: 'Cold Brew Coffee Kit', category: 'Food', priceRange: [25, 65], description: 'Everything you need to make perfect cold brew at home.' },
  { name: 'Design Patterns Book', category: 'Books', priceRange: [35, 65], description: 'Classic software engineering patterns for modern development.' },
  { name: 'The Pragmatic Programmer', category: 'Books', priceRange: [35, 55], description: 'Essential reading for every software developer.' },
  { name: 'Stand Desk Organizer', category: 'Home', priceRange: [25, 75], description: 'Bamboo desk organizer with multiple compartments.' },
  { name: 'Smart LED Bulbs 4-Pack', category: 'Home', priceRange: [29, 69], description: 'Color-changing smart bulbs, app and voice controlled.' },
  { name: 'Essential Oil Diffuser', category: 'Home', priceRange: [29, 89], description: 'Ultrasonic diffuser with 7 LED colors and timer.' },
  { name: 'Kitchen Knife Set', category: 'Home', priceRange: [49, 199], description: 'Professional 8-piece stainless steel knife set with block.' },
  { name: 'Vitamin C Serum', category: 'Beauty', priceRange: [19, 79], description: 'Brightening vitamin C serum with hyaluronic acid.' },
  { name: 'Facial Moisturizer SPF 50', category: 'Beauty', priceRange: [25, 65], description: 'Daily moisturizer with broad-spectrum SPF 50 protection.' },
  { name: 'Electric Toothbrush Pro', category: 'Beauty', priceRange: [49, 149], description: 'Sonic toothbrush with 3 modes and 30-day battery.' },
  { name: 'LEGO Architecture Set', category: 'Toys', priceRange: [49, 199], description: 'Iconic architectural landmark building set for adults and kids.' },
  { name: 'Board Game Strategy', category: 'Toys', priceRange: [29, 79], description: 'Award-winning strategy board game for 2-5 players.' },
  { name: 'Remote Control Car', category: 'Toys', priceRange: [35, 99], description: 'Off-road RC car with 4-wheel drive, 30mph top speed.' },
]

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function monthLabel(date: Date): string {
  return date.toLocaleString('en-US', { month: 'short', year: 'numeric' })
}

function addMonths(date: Date, n: number): Date {
  const d = new Date(date)
  d.setMonth(d.getMonth() + n)
  return d
}

export function seedDataIfEmpty(): void {
  const version = lsGet<number | boolean>('admin_seeded', false)
  if (version === 2) return

  // Generate a separate batch so saved records and their relationships stay intact.
  const savedProducts = lsGet<Product[]>('admin_products', [])
  const savedCustomers = lsGet<Customer[]>('admin_customers', [])
  const savedOrders = lsGet<Order[]>('admin_orders', [])
  const upgrading = version || savedProducts.length || savedCustomers.length || savedOrders.length
  const now = new Date()
  const months = upgrading ? 3 : 12
  const startDate = new Date(now.getFullYear(), now.getMonth() - months + 1, 1)
  const catalog = upgrading ? productData.slice(0, 8) : productData
  const products: Product[] = catalog.map((p, i) => {
    const id = crypto.randomUUID()
    const price = parseFloat((randInt(p.priceRange[0] * 100, p.priceRange[1] * 100) / 100).toFixed(2))
    const isLowStock = i % 6 === 0
    const stock = isLowStock ? randInt(1, 9) : randInt(15, 150)
    return {
      id,
      name: p.name,
      category: p.category,
      price,
      stock,
      imageUrl: `https://picsum.photos/seed/${id.slice(0, 8)}/400/300`,
      description: p.description,
      sku: `SKU-${i < 8 ? 'NEW-' : ''}${String(i < 8 ? i + 1 : i - 7).padStart(4, '0')}`,
      createdAt: new Date(startDate.getTime() - randInt(1, 90) * 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
    }
  })

  // Customers
  const customers: Customer[] = []
  const usedNames = new Set(savedCustomers.map(c => c.name))
  for (let i = 0; i < (upgrading ? 12 : 62); i++) {
    let name: string
    do {
      name = `${randItem(firstNames)} ${randItem(lastNames)}`
    } while (usedNames.has(name))
    usedNames.add(name)

    const [first, last] = name.split(' ')
    const joinDate = addMonths(startDate, i % months)
    if (i >= months) {
      joinDate.setDate(randInt(1, monthKey(joinDate) === monthKey(now) ? now.getDate() : 28))
    }

    customers.push({
      id: crypto.randomUUID(),
      name,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${randInt(1, 99)}@example.com`,
      phone: `+1 (${randInt(200, 999)}) ${randInt(200, 999)}-${randInt(1000, 9999)}`,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${first}${last}`,
      totalOrders: 0,
      totalSpent: 0,
      joinedAt: joinDate.toISOString(),
      lastOrderAt: null,
    })
  }

  const orders: Order[] = []
  for (let m = 0; m < months; m++) {
    const monthDate = addMonths(startDate, m)
    const end = Math.min(now.getTime(), addMonths(monthDate, 1).getTime() - 1)
    const baseCount = upgrading ? 8 + m * 4 : 14 + m * 2
    const orderCount = randInt(baseCount, baseCount + 4)

    for (let o = 0; o < orderCount; o++) {
      const orderDate = new Date(o === 0 ? end : randInt(monthDate.getTime(), end))
      const customer = randItem(customers.filter(c => c.joinedAt <= orderDate.toISOString()))
      const itemCount = randInt(1, 4)
      const items = Array.from({ length: itemCount }, () => {
        const product = randItem(products)
        const qty = randInt(1, 3)
        return {
          productId: product.id,
          productName: product.name,
          quantity: qty,
          unitPrice: product.price,
        }
      })
      const total = parseFloat(items.reduce((s, it) => s + it.quantity * it.unitPrice, 0).toFixed(2))

      let status: OrderStatus
      const ageDays = (now.getTime() - orderDate.getTime()) / 86400000
      if (ageDays > 60) {
        status = Math.random() < 0.85 ? 'delivered' : 'cancelled'
      } else if (ageDays > 20) {
        const r = Math.random()
        status = r < 0.6 ? 'delivered' : r < 0.8 ? 'shipped' : r < 0.9 ? 'processing' : 'pending'
      } else {
        const r = Math.random()
        status = r < 0.3 ? 'delivered' : r < 0.5 ? 'shipped' : r < 0.75 ? 'processing' : 'pending'
      }

      const order: Order = {
        id: crypto.randomUUID(),
        customerId: customer.id,
        customerName: customer.name,
        items,
        total,
        status,
        createdAt: orderDate.toISOString(),
        updatedAt: orderDate.toISOString(),
      }
      orders.push(order)

      customer.totalOrders++
      customer.totalSpent = parseFloat((customer.totalSpent + total).toFixed(2))
      if (!customer.lastOrderAt || orderDate.toISOString() > customer.lastOrderAt) {
        customer.lastOrderAt = orderDate.toISOString()
      }
    }
  }

  products.push(...savedProducts)
  customers.push(...savedCustomers)
  orders.push(...savedOrders)

  const monthlyStats: MonthlyStat[] = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1)
    const month = monthKey(date)
    const monthlyOrders = orders.filter(o => monthKey(new Date(o.createdAt)) === month)
    return {
      month,
      label: monthLabel(date),
      orders: monthlyOrders.length,
      revenue: Number(monthlyOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)),
      newCustomers: customers.filter(c => monthKey(new Date(c.joinedAt)) === month).length,
    }
  })

  const last = monthlyStats[monthlyStats.length - 1]
  const prev = monthlyStats[monthlyStats.length - 2]
  const revenueGrowth = prev?.revenue ? parseFloat((((last.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1)) : 0
  const ordersGrowth = prev?.orders ? parseFloat((((last.orders - prev.orders) / prev.orders) * 100).toFixed(1)) : 0
  const customersGrowth = prev?.newCustomers ? parseFloat((((last.newCustomers - prev.newCustomers) / prev.newCustomers) * 100).toFixed(1)) : 0

  const stats: DashboardStats = {
    totalRevenue: parseFloat(orders.reduce((s, o) => s + o.total, 0).toFixed(2)),
    totalOrders: orders.length,
    totalCustomers: customers.length,
    totalProducts: products.length,
    revenueGrowth,
    ordersGrowth,
    customersGrowth,
    monthlyStats,
  }

  lsSet('admin_products', products)
  lsSet('admin_customers', customers)
  lsSet('admin_orders', orders)
  lsSet('admin_stats', stats)
  lsSet('admin_seeded', 2)
}

export function resetSeedData(): void {
  localStorage.removeItem('admin_products')
  localStorage.removeItem('admin_customers')
  localStorage.removeItem('admin_orders')
  localStorage.removeItem('admin_stats')
  localStorage.removeItem('admin_seeded')
  seedDataIfEmpty()
}
