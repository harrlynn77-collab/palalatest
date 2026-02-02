"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wallet, FileText, TrendingUp, TrendingDown, DollarSign, Plus, Search, Download } from "lucide-react"

interface Invoice {
  id: string
  invoiceNumber: string
  client: string
  amount: number
  status: "draft" | "sent" | "paid" | "overdue"
  issueDate: string
  dueDate: string
  items: number
  description: string
}

interface Expense {
  id: string
  expenseNumber: string
  category: string
  description: string
  amount: number
  status: "pending" | "approved" | "rejected"
  date: string
  submittedBy: string
}

interface Transaction {
  id: string
  type: "income" | "expense"
  description: string
  amount: number
  date: string
  category: string
  reference: string
}

export default function AccountsManagement() {
  const { userProfile } = useAuth()
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with Firebase calls later
    const mockInvoices: Invoice[] = [
      {
        id: "1",
        invoiceNumber: "INV-2024-001",
        client: "ABC Corporation",
        amount: 25000,
        status: "paid",
        issueDate: "2024-01-15",
        dueDate: "2024-02-15",
        items: 5,
        description: "Construction materials supply"
      },
      {
        id: "2",
        invoiceNumber: "INV-2024-002",
        client: "XYZ Logistics",
        amount: 15000,
        status: "sent",
        issueDate: "2024-01-20",
        dueDate: "2024-02-20",
        items: 3,
        description: "Warehouse renovation services"
      },
      {
        id: "3",
        invoiceNumber: "INV-2024-003",
        client: "Retail Plus",
        amount: 7500,
        status: "overdue",
        issueDate: "2023-12-01",
        dueDate: "2024-01-01",
        items: 2,
        description: "Store setup consultation"
      }
    ]

    const mockExpenses: Expense[] = [
      {
        id: "1",
        expenseNumber: "EXP-2024-001",
        category: "Materials",
        description: "Steel beams purchase",
        amount: 12000,
        status: "approved",
        date: "2024-01-18",
        submittedBy: "John Doe"
      },
      {
        id: "2",
        expenseNumber: "EXP-2024-002",
        category: "Equipment",
        description: "Power tools rental",
        amount: 2500,
        status: "pending",
        date: "2024-01-22",
        submittedBy: "Jane Smith"
      },
      {
        id: "3",
        expenseNumber: "EXP-2024-003",
        category: "Utilities",
        description: "Office electricity bill",
        amount: 800,
        status: "approved",
        date: "2024-01-25",
        submittedBy: "Admin"
      }
    ]

    const mockTransactions: Transaction[] = [
      {
        id: "1",
        type: "income",
        description: "Payment received - ABC Corporation",
        amount: 25000,
        date: "2024-01-25",
        category: "Sales",
        reference: "INV-2024-001"
      },
      {
        id: "2",
        type: "expense",
        description: "Steel beams purchase",
        amount: 12000,
        date: "2024-01-18",
        category: "Materials",
        reference: "EXP-2024-001"
      },
      {
        id: "3",
        type: "income",
        description: "Partial payment - XYZ Logistics",
        amount: 7500,
        date: "2024-01-20",
        category: "Sales",
        reference: "INV-2024-002"
      }
    ]

    setTimeout(() => {
      setInvoices(mockInvoices)
      setExpenses(mockExpenses)
      setTransactions(mockTransactions)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": case "approved": return "bg-green-100 text-green-800"
      case "sent": case "pending": return "bg-blue-100 text-blue-800"
      case "draft": return "bg-gray-100 text-gray-800"
      case "overdue": case "rejected": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (!userProfile || (userProfile.role !== "admin" && userProfile.role !== "accounts")) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Access denied. You don't have permission to view this page.</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const totalRevenue = invoices.filter(inv => inv.status === "paid").reduce((sum, inv) => sum + inv.amount, 0)
  const pendingRevenue = invoices.filter(inv => inv.status === "sent").reduce((sum, inv) => sum + inv.amount, 0)
  const totalExpenses = expenses.filter(exp => exp.status === "approved").reduce((sum, exp) => sum + exp.amount, 0)
  const pendingExpenses = expenses.filter(exp => exp.status === "pending").reduce((sum, exp) => sum + exp.amount, 0)
  const overdueInvoices = invoices.filter(inv => inv.status === "overdue").length

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Accounts Management</h1>
        <div className="space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Invoice
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Paid invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">${pendingRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Unpaid invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">${totalExpenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Approved expenses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{overdueInvoices}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{invoice.invoiceNumber}</h3>
                      <p className="text-sm text-muted-foreground">{invoice.client}</p>
                      <p className="text-sm">{invoice.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {invoice.items} items | Due: {invoice.dueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(invoice.status)}>
                        {invoice.status}
                      </Badge>
                      <p className="text-lg font-bold mt-1">${invoice.amount.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">
                        Issued: {invoice.issueDate}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              New Expense
            </Button>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search expenses..."
                className="pl-8"
              />
            </div>
          </div>

          <div className="grid gap-4">
            {expenses.map((expense) => (
              <Card key={expense.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{expense.expenseNumber}</h3>
                      <p className="text-sm text-muted-foreground">{expense.category}</p>
                      <p className="text-sm">{expense.description}</p>
                      <p className="text-sm text-muted-foreground">
                        Submitted by: {expense.submittedBy} on {expense.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(expense.status)}>
                        {expense.status}
                      </Badge>
                      <p className="text-lg font-bold mt-1">${expense.amount.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Total Revenue:</span>
                  <span className="font-bold text-green-600">${totalRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Expenses:</span>
                  <span className="font-bold text-red-600">${totalExpenses.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Net Profit:</span>
                  <span className="font-bold text-blue-600">${(totalRevenue - totalExpenses).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending Revenue:</span>
                  <span className="font-bold text-orange-600">${pendingRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending Expenses:</span>
                  <span className="font-bold text-orange-600">${pendingExpenses.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-muted-foreground">{transaction.date}</p>
                      </div>
                      <div className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
