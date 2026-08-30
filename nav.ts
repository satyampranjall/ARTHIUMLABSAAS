import type { LucideIcon } from 'lucide-react'
import { BarChart3, Boxes, CreditCard, FileText, LayoutDashboard, Settings2 } from 'lucide-react'

export type NavKey = 'dashboard' | 'clients' | 'billing' | 'payments' | 'invoices' | 'settings'

export const navItems: Array<{ key: NavKey; label: string; icon: LucideIcon; description: string }> = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview & performance' },
  { key: 'clients', label: 'Clients', icon: Boxes, description: 'Client records & priority' },
  { key: 'billing', label: 'Billing', icon: CreditCard, description: 'Build and issue billings' },
  { key: 'payments', label: 'Payments', icon: BarChart3, description: 'Payment ledger & plans' },
  { key: 'invoices', label: 'Invoices', icon: FileText, description: 'Invoice center' },
  { key: 'settings', label: 'Settings', icon: Settings2, description: 'Workspace & catalog' }
]
