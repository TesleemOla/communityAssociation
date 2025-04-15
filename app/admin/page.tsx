"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building,
  User,
  Bell,
  LogOut,
  Home,
  Users,
  FileText,
  CreditCard,
  MessageSquare,
  Settings,
  ChevronRight,
  Plus,
  Calendar,
  BarChart,
  PieChart,
  LineChart,
} from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const handleSignOut = () => {
    // In a real app, you would handle sign out logic here
    window.location.href = "/"
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/admin" className="flex items-center gap-2 font-semibold">
          <Building className="h-6 w-6" />
          <span className="hidden md:inline-block">Community Association</span>
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <span className="text-sm font-medium">Admin Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-primary"></span>
            <span className="sr-only">Notifications</span>
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={handleSignOut}>
            <LogOut className="h-5 w-5" />
            <span className="sr-only">Sign out</span>
          </Button>
        </div>
      </header>
      <div className="flex flex-1">
        <aside className="hidden w-64 border-r bg-muted/40 md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex-1 overflow-auto py-2">
              <nav className="grid items-start px-2 text-sm font-medium">
                <Link
                  href="/admin"
                  className="flex items-center gap-3 rounded-lg bg-primary px-3 py-2 text-primary-foreground transition-all"
                >
                  <Home className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <Users className="h-4 w-4" />
                  Members
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <Calendar className="h-4 w-4" />
                  Events
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <FileText className="h-4 w-4" />
                  Documents
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <CreditCard className="h-4 w-4" />
                  Finances
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <MessageSquare className="h-4 w-4" />
                  Communications
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </nav>
            </div>
            <div className="mt-auto p-4">
              <div className="flex items-center gap-2 rounded-lg border bg-card p-4">
                <div className="grid gap-1">
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-muted-foreground">admin@example.com</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Admin Dashboard</h1>
          </div>
          <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="finances">Finances</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">128</div>
                    <p className="text-xs text-muted-foreground">+4 new this month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$32,000</div>
                    <p className="text-xs text-muted-foreground">+2% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground">5 require immediate attention</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">7</div>
                    <p className="text-xs text-muted-foreground">Next event in 3 days</p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>Monthly revenue breakdown for the current year</CardDescription>
                  </CardHeader>
                  <CardContent className="px-2">
                    <div className="h-[300px] flex items-center justify-center">
                      <BarChart className="h-60 w-60 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Revenue chart visualization</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="col-span-3">
                  <CardHeader>
                    <CardTitle>Member Activity</CardTitle>
                    <CardDescription>Recent member activity and engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          name: "John Doe",
                          action: "Submitted maintenance request",
                          time: "2 hours ago",
                        },
                        {
                          name: "Sarah Johnson",
                          action: "Made a payment",
                          time: "5 hours ago",
                        },
                        {
                          name: "Michael Rodriguez",
                          action: "RSVP'd to Community BBQ",
                          time: "Yesterday",
                        },
                        {
                          name: "Emily Wilson",
                          action: "Registered new account",
                          time: "2 days ago",
                        },
                      ].map((activity, i) => (
                        <div key={i} className="flex items-center">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                          <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{activity.name}</p>
                            <p className="text-sm text-muted-foreground">{activity.action}</p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                          <div className="ml-auto">
                            <Button variant="ghost" size="icon">
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Status</CardTitle>
                    <CardDescription>Member payment status for current month</CardDescription>
                  </CardHeader>
                  <CardContent className="px-2">
                    <div className="h-[200px] flex items-center justify-center">
                      <PieChart className="h-40 w-40 text-muted-foreground" />
                      <div className="ml-4 space-y-1">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-primary mr-2"></div>
                          <p className="text-sm">Paid (85%)</p>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-muted mr-2"></div>
                          <p className="text-sm">Pending (10%)</p>
                        </div>
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-destructive mr-2"></div>
                          <p className="text-sm">Overdue (5%)</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Maintenance Trends</CardTitle>
                    <CardDescription>Maintenance request trends over time</CardDescription>
                  </CardHeader>
                  <CardContent className="px-2">
                    <div className="h-[200px] flex items-center justify-center">
                      <LineChart className="h-40 w-40 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground ml-4">Maintenance request trends visualization</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="members" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Member Directory</CardTitle>
                    <CardDescription>Manage community members and their information</CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Member
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <div className="grid grid-cols-5 gap-4 p-4 font-medium">
                      <div>Name</div>
                      <div>Unit</div>
                      <div>Email</div>
                      <div>Status</div>
                      <div>Actions</div>
                    </div>
                    <div className="divide-y">
                      {[
                        {
                          name: "John Doe",
                          unit: "4B",
                          email: "john.doe@example.com",
                          status: "Active",
                        },
                        {
                          name: "Sarah Johnson",
                          unit: "12A",
                          email: "sarah.j@example.com",
                          status: "Active",
                        },
                        {
                          name: "Michael Rodriguez",
                          unit: "7C",
                          email: "mrodriguez@example.com",
                          status: "Active",
                        },
                        {
                          name: "Emily Wilson",
                          unit: "2D",
                          email: "emily.w@example.com",
                          status: "Pending",
                        },
                        {
                          name: "David Thompson",
                          unit: "9A",
                          email: "david.t@example.com",
                          status: "Active",
                        },
                      ].map((member, i) => (
                        <div key={i} className="grid grid-cols-5 gap-4 p-4">
                          <div>{member.name}</div>
                          <div>{member.unit}</div>
                          <div>{member.email}</div>
                          <div>
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                member.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {member.status}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Export Directory</Button>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="finances" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Financial Overview</CardTitle>
                  <CardDescription>Manage association finances and payment records</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <div className="rounded-lg border p-4">
                        <div className="font-medium">Total Revenue YTD</div>
                        <div className="mt-2 text-2xl font-bold">$384,000</div>
                        <div className="text-xs text-muted-foreground">+12% from last year</div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <div className="font-medium">Outstanding Dues</div>
                        <div className="mt-2 text-2xl font-bold">$15,750</div>
                        <div className="text-xs text-muted-foreground">12 accounts overdue</div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <div className="font-medium">Reserve Fund</div>
                        <div className="mt-2 text-2xl font-bold">$125,000</div>
                        <div className="text-xs text-muted-foreground">Target: $150,000</div>
                      </div>
                    </div>
                    <div className="rounded-md border">
                      <div className="grid grid-cols-5 gap-4 p-4 font-medium">
                        <div>Date</div>
                        <div>Description</div>
                        <div>Category</div>
                        <div>Amount</div>
                        <div>Status</div>
                      </div>
                      <div className="divide-y">
                        {[
                          {
                            date: "May 1, 2023",
                            description: "Monthly Dues Collection",
                            category: "Income",
                            amount: "$32,000",
                            status: "Completed",
                          },
                          {
                            date: "Apr 28, 2023",
                            description: "Landscaping Services",
                            category: "Expense",
                            amount: "$4,500",
                            status: "Completed",
                          },
                          {
                            date: "Apr 15, 2023",
                            description: "Pool Maintenance",
                            category: "Expense",
                            amount: "$1,200",
                            status: "Completed",
                          },
                          {
                            date: "Apr 10, 2023",
                            description: "Special Assessment",
                            category: "Income",
                            amount: "$15,000",
                            status: "Completed",
                          },
                          {
                            date: "Apr 5, 2023",
                            description: "Insurance Premium",
                            category: "Expense",
                            amount: "$8,750",
                            status: "Completed",
                          },
                        ].map((transaction, i) => (
                          <div key={i} className="grid grid-cols-5 gap-4 p-4">
                            <div>{transaction.date}</div>
                            <div>{transaction.description}</div>
                            <div>{transaction.category}</div>
                            <div>{transaction.amount}</div>
                            <div>
                              <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                {transaction.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Generate Report</Button>
                  <Button>Add Transaction</Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="maintenance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Maintenance Requests</CardTitle>
                  <CardDescription>Manage and track maintenance requests from residents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <div className="grid grid-cols-6 gap-4 p-4 font-medium">
                      <div>Date</div>
                      <div>Resident</div>
                      <div>Description</div>
                      <div>Location</div>
                      <div>Priority</div>
                      <div>Status</div>
                    </div>
                    <div className="divide-y">
                      {[
                        {
                          date: "Apr 30, 2023",
                          resident: "John Doe",
                          description: "Leaking faucet in bathroom",
                          location: "Unit 4B",
                          priority: "Medium",
                          status: "In Progress",
                        },
                        {
                          date: "Apr 28, 2023",
                          resident: "Sarah Johnson",
                          description: "Broken light fixture in hallway",
                          location: "Unit 12A",
                          priority: "Low",
                          status: "Scheduled",
                        },
                        {
                          date: "Apr 25, 2023",
                          resident: "Michael Rodriguez",
                          description: "AC not working properly",
                          location: "Unit 7C",
                          priority: "High",
                          status: "In Progress",
                        },
                        {
                          date: "Apr 20, 2023",
                          resident: "Emily Wilson",
                          description: "Garbage disposal jammed",
                          location: "Unit 2D",
                          priority: "Medium",
                          status: "Completed",
                        },
                        {
                          date: "Apr 15, 2023",
                          resident: "David Thompson",
                          description: "Cracked window",
                          location: "Unit 9A",
                          priority: "Medium",
                          status: "Scheduled",
                        },
                      ].map((request, i) => (
                        <div key={i} className="grid grid-cols-6 gap-4 p-4">
                          <div>{request.date}</div>
                          <div>{request.resident}</div>
                          <div>{request.description}</div>
                          <div>{request.location}</div>
                          <div>
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                request.priority === "High"
                                  ? "bg-red-100 text-red-800"
                                  : request.priority === "Medium"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {request.priority}
                            </span>
                          </div>
                          <div>
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                request.status === "Completed"
                                  ? "bg-green-100 text-green-800"
                                  : request.status === "In Progress"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {request.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Export Requests</Button>
                  <Button>Assign Vendor</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
