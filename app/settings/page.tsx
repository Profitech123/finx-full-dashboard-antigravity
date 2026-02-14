"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Lock, User, Palette, Globe, Save } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
    return (
        <div className="flex-1 space-y-8 p-8 pt-6">
            <div className="space-y-0.5">
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your account settings and email preferences.
                </p>
            </div>
            <Separator className="my-6" />

            <Tabs defaultValue="profile" className="space-y-6">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="profile" className="gap-2"><User className="h-4 w-4" /> Profile</TabsTrigger>
                    <TabsTrigger value="notifications" className="gap-2"><Bell className="h-4 w-4" /> Notifications</TabsTrigger>
                    <TabsTrigger value="appearance" className="gap-2"><Palette className="h-4 w-4" /> Appearance</TabsTrigger>
                    <TabsTrigger value="security" className="gap-2"><Lock className="h-4 w-4" /> Security</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile Information</CardTitle>
                            <CardDescription>Update your photo and personal details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src="/placeholder-user.jpg" alt="User" />
                                    <AvatarFallback className="text-xl">VS</AvatarFallback>
                                </Avatar>
                                <div className="space-y-2">
                                    <Button variant="outline" size="sm">Change photo</Button>
                                    <p className="text-xs text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
                                </div>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First name</Label>
                                    <Input id="firstName" defaultValue="Vanessa" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last name</Label>
                                    <Input id="lastName" defaultValue="S." />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" defaultValue="vanessa@finx.ae" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone number</Label>
                                    <Input id="phone" defaultValue="+971 50 123 4567" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="bio">Bio</Label>
                                    <Input id="bio" defaultValue="Senior Mortgage Advisor specializing in Dubai Marina properties." />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button><Save className="mr-2 h-4 w-4" /> Save changes</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Email Notifications</CardTitle>
                            <CardDescription>Choose what updates you want to receive via email.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="new-leads" className="flex flex-col space-y-1">
                                    <span>New Leads</span>
                                    <span className="font-normal text-xs text-muted-foreground">Receive emails when a new lead is assigned to you.</span>
                                </Label>
                                <Switch id="new-leads" defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="updates" className="flex flex-col space-y-1">
                                    <span>Application Updates</span>
                                    <span className="font-normal text-xs text-muted-foreground">Receive emails when a deal status changes.</span>
                                </Label>
                                <Switch id="updates" defaultChecked />
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between space-x-2">
                                <Label htmlFor="marketing" className="flex flex-col space-y-1">
                                    <span>Marketing Newsletter</span>
                                    <span className="font-normal text-xs text-muted-foreground">Receive weekly digest of market trends.</span>
                                </Label>
                                <Switch id="marketing" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline">Save preferences</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="appearance">
                    <Card>
                        <CardHeader>
                            <CardTitle>Theme Preferences</CardTitle>
                            <CardDescription>Customize how the dashboard looks on your device.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Interface Theme</Label>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="border-2 border-primary rounded-md p-2 cursor-pointer bg-white">
                                        <div className="h-20 bg-gray-100 rounded mb-2"></div>
                                        <div className="text-center text-sm font-medium">Light</div>
                                    </div>
                                    <div className="border rounded-md p-2 cursor-pointer bg-slate-950">
                                        <div className="h-20 bg-slate-800 rounded mb-2"></div>
                                        <div className="text-center text-sm font-medium text-white">Dark</div>
                                    </div>
                                    <div className="border rounded-md p-2 cursor-pointer bg-slate-100">
                                        <div className="h-20 bg-gray-200 rounded mb-2"></div>
                                        <div className="text-center text-sm font-medium">System</div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button>Update theme</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
