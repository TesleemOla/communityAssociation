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
  Calendar,
  FileText,
  CreditCard,
  MessageSquare,
  Settings,
  ChevronRight,
  Plus,
} from "lucide-react"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const handleSignOut = () => {
    // In a real app, you would handle sign out logic here
    window.location.href = "/"
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Building className="h-6 w-6" />
          <span className="hidden md:inline-block">Community Association</span>
        </Link>
        <nav className="hidden flex-1 md:flex">
          <ul className="flex flex-1 items-center gap-4 sm:gap-6">
            <li>
              <Link href="/dashboard" className="text-sm font-medium text-primary">
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Events
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Documents
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Payments
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Community
              </Link>
            </li>
          </ul>
        </nav>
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
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-lg bg-primary px-3 py-2 text-primary-foreground transition-all"
                >
                  <Home className="h-4 w-4" />
                  Dashboard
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
                  Payments
                </Link>
                <Link
                  href="#"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground"
                >
                  <MessageSquare className="h-4 w-4" />
                  Community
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
                  <p className="text-sm font-medium">John Doe</p>
                  <p className="text-xs text-muted-foreground">123 Main St, Apt 4B</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
          </div>
          <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Account Balance</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$250.00</div>
                    <p className="text-xs text-muted-foreground">Due on May 1, 2023</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">Next: Community BBQ</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Maintenance Requests</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1</div>
                    <p className="text-xs text-muted-foreground">1 in progress</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Community Messages</CardTitle>
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">5</div>
                    <p className="text-xs text-muted-foreground">2 unread messages</p>
                  </CardContent>
                </Card>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                  <CardHeader>
                    <CardTitle>Upcoming Events</CardTitle>
                    <CardDescription>Stay up to date with community events</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          title: "Community BBQ",
                          date: "May 15, 2023",
                          time: "12:00 PM - 3:00 PM",
                          location: "Community Park",
                        },
                        {
                          title: "Board Meeting",
                          date: "May 20, 2023",
                          time: "7:00 PM - 8:30 PM",
                          location: "Community Center",
                        },
                        {
                          title: "Pool Opening",
                          date: "May 27, 2023",
                          time: "10:00 AM",
                          location: "Community Pool",
                        },
                      ].map((event, i) => (
                        <div key={i} className="flex items-center">
                          <div className="flex items-center justify-center rounded-md border bg-muted p-2 text-muted-foreground">
                            <Calendar className="h-5 w-5" />
                          </div>
                          <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{event.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {event.date} • {event.time}
                            </p>
                            <p className="text-sm text-muted-foreground">{event.location}</p>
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
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <Calendar className="mr-2 h-4 w-4" />
                      View All Events
                    </Button>
                  </CardFooter>
                </Card>
                <Card className="col-span-3">
                  <CardHeader>
                    <CardTitle>Recent Announcements</CardTitle>
                    <CardDescription>Latest news from the community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          title: "Pool Maintenance Schedule",
                          date: "April 28, 2023",
                          description: "The pool will be closed for maintenance on May 10-12.",
                        },
                        {
                          title: "New Community Website",
                          date: "April 15, 2023",
                          description: "We're excited to launch our new community website!",
                        },
                        {
                          title: "Parking Regulations Update",
                          date: "April 5, 2023",
                          description: "Please review the updated parking regulations.",
                        },
                      ].map((announcement, i) => (
                        <div key={i} className="space-y-1">
                          <h3 className="font-medium">{announcement.title}</h3>
                          <p className="text-xs text-muted-foreground">{announcement.date}</p>
                          <p className="text-sm">{announcement.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      View All Announcements
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="payments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>View your recent payments and upcoming dues</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border">
                      <div className="grid grid-cols-4 gap-4 p-4 font-medium">
                        <div>Date</div>
                        <div>Description</div>
                        <div>Amount</div>
                        <div>Status</div>
                      </div>
                      <div className="divide-y">
                        {[
                          {
                            date: "Apr 1, 2023",
                            description: "Monthly HOA Dues",
                            amount: "$250.00",
                            status: "Paid",
                          },
                          {
                            date: "Mar 1, 2023",
                            description: "Monthly HOA Dues",
                            amount: "$250.00",
                            status: "Paid",
                          },
                          {
                            date: "Feb 1, 2023",
                            description: "Monthly HOA Dues",
                            amount: "$250.00",
                            status: "Paid",
                          },
                        ].map((payment, i) => (
                          <div key={i} className="grid grid-cols-4 gap-4 p-4">
                            <div>{payment.date}</div>
                            <div>{payment.description}</div>
                            <div>{payment.amount}</div>
                            <div>
                              <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                {payment.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Export History</Button>
                  <Button>Make a Payment</Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="maintenance" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Maintenance Requests</CardTitle>
                    <CardDescription>Submit and track maintenance requests</CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    New Request
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border">
                      <div className="grid grid-cols-4 gap-4 p-4 font-medium">
                        <div>Date</div>
                        <div>Description</div>
                        <div>Location</div>
                        <div>Status</div>
                      </div>
                      <div className="divide-y">
                        {[
                          {
                            date: "Apr 15, 2023",
                            description: "Leaking faucet in bathroom",
                            location: "Unit 4B",
                            status: "In Progress",
                          },
                        ].map((request, i) => (
                          <div key={i} className="grid grid-cols-4 gap-4 p-4">
                            <div>{request.date}</div>
                            <div>{request.description}</div>
                            <div>{request.location}</div>
                            <div>
                              <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                                {request.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="documents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Community Documents</CardTitle>
                  <CardDescription>Access important community documents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-md border">
                      <div className="grid grid-cols-3 gap-4 p-4 font-medium">
                        <div>Document</div>
                        <div>Date Added</div>
                        <div>Actions</div>
                      </div>
                      <div className="divide-y">
                        {[
                          {
                            name: "Community Bylaws",
                            date: "Jan 15, 2023",
                          },
                          {
                            name: "HOA Rules and Regulations",
                            date: "Jan 15, 2023",
                          },
                          {
                            name: "Board Meeting Minutes - March 2023",
                            date: "Apr 5, 2023",
                          },
                          {
                            name: "Annual Budget 2023",
                            date: "Dec 10, 2022",
                          },
                        ].map((doc, i) => (
                          <div key={i} className="grid grid-cols-3 gap-4 p-4">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              {doc.name}
                            </div>
                            <div>{doc.date}</div>
                            <div>
                              <Button variant="ghost" size="sm">
                                Download
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
