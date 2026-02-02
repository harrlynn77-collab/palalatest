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
import { HardHat, Package, ClipboardList, Plus, Search, AlertCircle, TrendingUp, TrendingDown } from "lucide-react"

interface Project {
  id: string
  name: string
  client: string
  status: "planning" | "in-progress" | "completed" | "on-hold"
  priority: "low" | "medium" | "high"
  startDate: string
  endDate: string
  progress: number
  budget: number
  spent: number
}

interface Order {
  id: string
  orderNumber: string
  customer: string
  product: string
  quantity: number
  status: "pending" | "processing" | "shipped" | "delivered"
  orderDate: string
  deliveryDate: string
  total: number
}

interface InventoryItem {
  id: string
  name: string
  sku: string
  category: string
  quantity: number
  minStock: number
  unitPrice: number
  location: string
  status: "in-stock" | "low-stock" | "out-of-stock"
}

export default function ProductionManagement() {
  const { userProfile } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with Firebase calls later
    const mockProjects: Project[] = [
      {
        id: "1",
        name: "Office Building Construction",
        client: "ABC Corporation",
        status: "in-progress",
        priority: "high",
        startDate: "2024-01-01",
        endDate: "2024-06-30",
        progress: 65,
        budget: 500000,
        spent: 325000
      },
      {
        id: "2",
        name: "Warehouse Renovation",
        client: "XYZ Logistics",
        status: "planning",
        priority: "medium",
        startDate: "2024-02-15",
        endDate: "2024-04-30",
        progress: 15,
        budget: 150000,
        spent: 22500
      },
      {
        id: "3",
        name: "Retail Store Setup",
        client: "Retail Plus",
        status: "completed",
        priority: "low",
        startDate: "2023-11-01",
        endDate: "2024-01-15",
        progress: 100,
        budget: 75000,
        spent: 72000
      }
    ]

    const mockOrders: Order[] = [
      {
        id: "1",
        orderNumber: "ORD-2024-001",
        customer: "Construction Co.",
        product: "Steel Beams",
        quantity: 500,
        status: "processing",
        orderDate: "2024-01-20",
        deliveryDate: "2024-02-01",
        total: 25000
      },
      {
        id: "2",
        orderNumber: "ORD-2024-002",
        customer: "BuildRight Inc.",
        product: "Cement Bags",
        quantity: 1000,
        status: "shipped",
        orderDate: "2024-01-18",
        deliveryDate: "2024-01-25",
        total: 15000
      }
    ]

    const mockInventory: InventoryItem[] = [
      {
        id: "1",
        name: "Steel Beams",
        sku: "STL-001",
        category: "Raw Materials",
        quantity: 250,
        minStock: 100,
        unitPrice: 50,
        location: "Warehouse A",
        status: "in-stock"
      },
      {
        id: "2",
        name: "Cement Bags",
        sku: "CEM-001",
        category: "Raw Materials",
        quantity: 80,
        minStock: 100,
        unitPrice: 15,
        location: "Warehouse B",
        status: "low-stock"
      },
      {
        id: "3",
        name: "Power Tools",
        sku: "TOOL-001",
        category: "Equipment",
        quantity: 0,
        minStock: 20,
        unitPrice: 250,
        location: "Warehouse C",
        status: "out-of-stock"
      }
    ]

    setTimeout(() => {
      setProjects(mockProjects)
      setOrders(mockOrders)
      setInventory(mockInventory)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": case "delivered": case "in-stock": return "bg-green-100 text-green-800"
      case "in-progress": case "processing": return "bg-blue-100 text-blue-800"
      case "planning": case "pending": return "bg-yellow-100 text-yellow-800"
      case "on-hold": case "shipped": return "bg-orange-100 text-orange-800"
      case "out-of-stock": return "bg-red-100 text-red-800"
      case "low-stock": return "bg-amber-100 text-amber-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  if (!userProfile || (userProfile.role !== "admin" && userProfile.role !== "production")) {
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

  const totalProjectsValue = projects.reduce((sum, p) => sum + p.budget, 0)
  const activeProjects = projects.filter(p => p.status === "in-progress").length
  const lowStockItems = inventory.filter(item => item.status === "low-stock" || item.status === "out-of-stock").length

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Production Management</h1>
        <div className="space-x-2">
          <Button variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <HardHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjects}</div>
            <p className="text-xs text-muted-foreground">Currently in progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">Need restocking</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Project Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalProjectsValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total portfolio value</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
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
                <SelectItem value="planning">Planning</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="on-hold">On Hold</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {projects.map((project) => (
              <Card key={project.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{project.name}</h3>
                      <p className="text-sm text-muted-foreground">{project.client}</p>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge className={getStatusColor(project.status)}>
                        {project.status}
                      </Badge>
                      <Badge className={getPriorityColor(project.priority)}>
                        {project.priority}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Budget: </span>
                      <span className="font-medium">${project.budget.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Spent: </span>
                      <span className="font-medium">${project.spent.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Start: </span>
                      <span className="font-medium">{project.startDate}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">End: </span>
                      <span className="font-medium">{project.endDate}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="grid gap-4">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{order.orderNumber}</h3>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-sm">{order.product}</p>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {order.quantity} | Total: ${order.total.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        Order: {order.orderDate}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Delivery: {order.deliveryDate}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid gap-4">
            {inventory.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                      <p className="text-sm">{item.category}</p>
                      <p className="text-sm text-muted-foreground">
                        Location: {item.location} | Unit Price: ${item.unitPrice}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                      <p className="text-sm font-medium mt-1">
                        {item.quantity} units
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Min: {item.minStock}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
