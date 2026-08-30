export type Priority = 'low' | 'medium' | 'high' | 'urgent'
export type ClientStatus = 'active' | 'inactive' | 'lead'
export type BillingStatus = 'draft' | 'issued' | 'partially_paid' | 'paid' | 'cancelled'
export type BillingType = 'one_time' | 'monthly' | 'quarterly' | 'yearly'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'
export type InvoiceStatus = 'draft' | 'sent' | 'unpaid' | 'partially_paid' | 'paid' | 'overdue' | 'void'

export interface Profile {
  id: string
  display_name: string
  workspace_name: string
  logo_variant: string
}

export interface Client {
  id: string
  user_id: string
  name: string
  company: string
  email: string
  phone: string
  status: ClientStatus
  priority: Priority
  notes: string
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  user_id: string
  name: string
  description: string
  category: string
  billing_type: BillingType
  price: number
  active: boolean
  logo_variant: string
  created_at: string
  updated_at: string
}

export interface Billing {
  id: string
  user_id: string
  client_id: string
  billing_date: string
  status: BillingStatus
  period: string
  notes: string
  subtotal: number
  tax: number
  total: number
  created_at: string
  updated_at: string
}

export interface BillingItem {
  id: string
  billing_id: string
  service_id: string
  quantity: number
  unit_price: number
  amount: number
}

export interface Payment {
  id: string
  user_id: string
  billing_id: string | null
  client_id: string
  amount: number
  payment_date: string
  method: string
  status: PaymentStatus
  reference: string
}

export interface Invoice {
  id: string
  user_id: string
  client_id: string
  billing_id: string | null
  invoice_number: string
  issue_date: string
  due_date: string
  status: InvoiceStatus
  notes: string
  subtotal: number
  tax: number
  total: number
  paid_amount: number
}

export interface InvoiceItem {
  id: string
  invoice_id: string
  description: string
  quantity: number
  unit_price: number
  amount: number
}

export interface TeamMember {
  id: string
  user_id: string
  email: string
  name: string
  role: string
  status: 'invited' | 'active' | 'disabled'
}
