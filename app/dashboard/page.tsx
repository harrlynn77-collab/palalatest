"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
    Users, 
    HardHat, 
    FileText, 
    Settings, 
    TrendingUp, 
    TrendingDown, 
    DollarSign, 
    Calendar,
    Clock,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Activity,
    BarChart3,
    PieChart,
    Target,
    Briefcase,
    Building,
    Truck,
    Package,
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal
} from "lucide-react"

interface DashboardMetric {
    title: string
    value: string | number
    change: number
    changeType: "increase" | "decrease"
    icon: React.ElementType
    color: string
    trend?: "up" | "down"
}

interface RecentActivity {
    id: string
    type: "project" | "invoice" | "employee" | "order"
    title: string
    description: string
    timestamp: string
    status: "success" | "warning" | "error" | "info"
    user?: string
}

interface TaskItem {
    id: string
    title: string
    priority: "high" | "medium" | "low"
    dueDate: string
    assignee?: string
    status: "pending" | "in-progress" | "completed"
}

export default function Dashboard() {
    const { userProfile } = useAuth()
    const [loading, setLoading] = useState(true)
    const [selectedPeriod, setSelectedPeriod] = useState("week")
    const [metrics, setMetrics] = useState<DashboardMetric[]>([])
    const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
    const [tasks, setTasks] = useState<TaskItem[]>([])

    useEffect(() => {
        // Mock data - replace with Firebase calls later
        const mockMetrics: DashboardMetric[] = [
            {
                title: "Total Revenue",
                value: "$485,290",
                change: 12.5,
                changeType: "increase",
                icon: DollarSign,
                color: "text-green-600",
                trend: "up"
            },
            {
                title: "Active Projects",
                value: 24,
                change: 8.2,
                changeType: "increase",
                icon: HardHat,
                color: "text-blue-600",
                trend: "up"
            },
            {
                title: "Total Employees",
                value: 156,
                change: 3.1,
                changeType: "increase",
                icon: Users,
                color: "text-purple-600",
                trend: "up"
            },
            {
                title: "Pending Invoices",
                value: 18,
                change: -5.4,
                changeType: "decrease",
                icon: FileText,
                color: "text-orange-600",
                trend: "down"
            }
        ]

        const mockActivities: RecentActivity[] = [
            {
                id: "1",
                type: "project",
                title: "Office Building Construction",
                description: "Project milestone completed - Foundation work finished",
                timestamp: "2 hours ago",
                status: "success",
                user: "John Doe"
            },
            {
                id: "2",
                type: "invoice",
                title: "Invoice INV-2024-001",
                description: "Payment received from ABC Corporation",
                timestamp: "4 hours ago",
                status: "success",
                user: "Jane Smith"
            },
            {
                id: "3",
                type: "employee",
                title: "New Employee Onboarding",
                description: "Mike Johnson completed orientation",
                timestamp: "6 hours ago",
                status: "info",
                user: "HR Team"
            },
            {
                id: "4",
                type: "order",
                title: "Order ORD-2024-002",
                description: "Steel shipment delayed - Supplier issue",
                timestamp: "8 hours ago",
                status: "warning",
                user: "Production Team"
            },
            {
                id: "5",
                type: "project",
                title: "Warehouse Renovation",
                description: "Budget approval pending",
                timestamp: "1 day ago",
                status: "warning",
                user: "Admin"
            }
        ]

        const mockTasks: TaskItem[] = [
            {
                id: "1",
                title: "Review Q1 Financial Reports",
                priority: "high",
                dueDate: "2024-01-30",
                assignee: "Jane Smith",
                status: "pending"
            },
            {
                id: "2",
                title: "Complete safety inspection for Project A",
                priority: "high",
                dueDate: "2024-01-28",
                assignee: "John Doe",
                status: "in-progress"
            },
            {
                id: "3",
                title: "Update employee handbook",
                priority: "medium",
                dueDate: "2024-02-05",
                assignee: "HR Team",
                status: "pending"
            },
            {
                id: "4",
                title: "Order new office supplies",
                priority: "low",
                dueDate: "2024-02-10",
                assignee: "Admin",
                status: "completed"
            }
        ]

        setTimeout(() => {
            setMetrics(mockMetrics)
            setRecentActivities(mockActivities)
            setTasks(mockTasks)
            setLoading(false)
        }, 1500)
    }, [])

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "success": return <CheckCircle className="h-4 w-4 text-green-500" />
            case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-500" />
            case "error": return <XCircle className="h-4 w-4 text-red-500" />
            case "info": return <Activity className="h-4 w-4 text-blue-500" />
            default: return <Activity className="h-4 w-4 text-gray-500" />
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "bg-red-100 text-red-800 border-red-200"
            case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200"
            case "low": return "bg-green-100 text-green-800 border-green-200"
            default: return "bg-gray-100 text-gray-800 border-gray-200"
        }
    }

    const getTaskStatusColor = (status: string) => {
        switch (status) {
            case "completed": return "bg-green-100 text-green-800"
            case "in-progress": return "bg-blue-100 text-blue-800"
            case "pending": return "bg-gray-100 text-gray-800"
            default: return "bg-gray-100 text-gray-800"
        }
    }

    const getActivityIcon = (type: string) => {
        switch (type) {
            case "project": return <HardHat className="h-4 w-4" />
            case "invoice": return <FileText className="h-4 w-4" />
            case "employee": return <Users className="h-4 w-4" />
            case "order": return <Package className="h-4 w-4" />
            default: return <Activity className="h-4 w-4" />
        }
    }

    if (!userProfile) return null

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        )
    }

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Executive Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome back, {userProfile.name}. Here's what's happening at PALA Industries today.
                    </p>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
                        {["day", "week", "month", "year"].map((period) => (
                            <Button
                                key={period}
                                variant={selectedPeriod === period ? "default" : "ghost"}
                                size="sm"
                                onClick={() => setSelectedPeriod(period)}
                                className="capitalize"
                            >
                                {period}
                            </Button>
                        ))}
                    </div>
                    <Button>
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule Report
                    </Button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric, index) => (
                    <Card key={index} className="relative overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {metric.title}
                            </CardTitle>
                            <div className="flex items-center space-x-2">
                                <metric.icon className={`h-4 w-4 ${metric.color}`} />
                                <Button variant="ghost" size="icon" className="h-6 w-6">
                                    <MoreHorizontal className="h-3 w-3" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{metric.value}</div>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                {metric.trend === "up" ? (
                                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                                ) : (
                                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                                )}
                                <span className={metric.changeType === "increase" ? "text-green-600" : "text-red-600"}>
                                    {Math.abs(metric.change)}%
                                </span>
                                <span>from last {selectedPeriod}</span>
                            </div>
                        </CardContent>
                        {/* Progress indicator */}
                        <div className="absolute bottom-0 left-0 h-1 w-full bg-muted">
                            <div 
                                className={`h-full ${metric.color.replace('text-', 'bg-')} opacity-20`}
                                style={{ width: `${Math.abs(metric.change) * 5}%` }}
                            />
                        </div>
                    </Card>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Recent Activities */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center">
                                <Activity className="h-5 w-5 mr-2" />
                                Recent Activities
                            </CardTitle>
                            <Button variant="outline" size="sm">
                                View All
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentActivities.map((activity) => (
                                    <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                        <div className="flex-shrink-0 mt-1">
                                            {getStatusIcon(activity.status)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center space-x-2">
                                                {getActivityIcon(activity.type)}
                                                <p className="font-medium text-sm">{activity.title}</p>
                                            </div>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {activity.description}
                                            </p>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <Clock className="h-3 w-3 text-muted-foreground" />
                                                <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                                                {activity.user && (
                                                    <>
                                                        <span className="text-xs text-muted-foreground">•</span>
                                                        <span className="text-xs text-muted-foreground">{activity.user}</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Tasks & Quick Actions */}
                <div className="space-y-6">
                    {/* Priority Tasks */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="flex items-center">
                                <Target className="h-5 w-5 mr-2" />
                                Priority Tasks
                            </CardTitle>
                            <Button variant="outline" size="sm">
                                Add Task
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {tasks.slice(0, 4).map((task) => (
                                    <div key={task.id} className="p-3 rounded-lg border bg-card">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-sm">{task.title}</p>
                                                <div className="flex items-center space-x-2 mt-2">
                                                    <Badge variant="outline" className={getPriorityColor(task.priority)}>
                                                        {task.priority}
                                                    </Badge>
                                                    <Badge variant="secondary" className={getTaskStatusColor(task.status)}>
                                                        {task.status}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center space-x-2 mt-2">
                                                    <Calendar className="h-3 w-3 text-muted-foreground" />
                                                    <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                                                    {task.assignee && (
                                                        <>
                                                            <span className="text-xs text-muted-foreground">•</span>
                                                            <span className="text-xs text-muted-foreground">{task.assignee}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <BarChart3 className="h-5 w-5 mr-2" />
                                Quick Stats
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Project Completion Rate</span>
                                    <span className="font-bold">87%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{ width: "87%" }}></div>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Employee Satisfaction</span>
                                    <span className="font-bold">92%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: "92%" }}></div>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Budget Utilization</span>
                                    <span className="font-bold">73%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-amber-600 h-2 rounded-full" style={{ width: "73%" }}></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Department Overview */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center">
                        <Building className="h-5 w-5 mr-2" />
                        Department Overview
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-4">
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Users className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-semibold">HR Department</p>
                                    <p className="text-sm text-muted-foreground">12 employees</p>
                                </div>
                            </div>
                            <div className="mt-3 text-xs text-blue-600">
                                3 pending requests
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-amber-100 rounded-lg">
                                    <HardHat className="h-5 w-5 text-amber-600" />
                                </div>
                                <div>
                                    <p className="font-semibold">Production</p>
                                    <p className="text-sm text-muted-foreground">45 employees</p>
                                </div>
                            </div>
                            <div className="mt-3 text-xs text-amber-600">
                                8 active projects
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-green-100 rounded-lg">
                                    <DollarSign className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-semibold">Accounts</p>
                                    <p className="text-sm text-muted-foreground">8 employees</p>
                                </div>
                            </div>
                            <div className="mt-3 text-xs text-green-600">
                                15 invoices pending
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-purple-100 rounded-lg">
                                    <Settings className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-semibold">Admin</p>
                                    <p className="text-sm text-muted-foreground">3 employees</p>
                                </div>
                            </div>
                            <div className="mt-3 text-xs text-purple-600">
                                        System healthy
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
