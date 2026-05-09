import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Bell, Lock, User, CreditCard } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
      </div>

      {/* Account Settings */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Account Settings</h2>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
              <Input placeholder="John" className="bg-background border-border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
              <Input placeholder="Doe" className="bg-background border-border" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
            <Input placeholder="anunehapeteti@gmail.com" type="email" className="bg-background border-border" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
            <textarea
              placeholder="Tell us about yourself..."
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:border-primary outline-none transition-colors"
              rows={4}
            ></textarea>
          </div>

          <Button className="bg-gradient-to-r from-primary to-accent text-white">Save Changes</Button>
        </div>
      </Card>

      {/* Security */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Security</h2>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Password</h3>
            <Button variant="outline" className="border-border">
              Change Password
            </Button>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground mb-4">Two-Factor Authentication</h3>
            <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security to your account</p>
            <Button variant="outline" className="border-border">
              Enable 2FA
            </Button>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground mb-4">Active Sessions</h3>
            <p className="text-sm text-muted-foreground mb-4">Manage your active sessions across devices</p>
            <Button variant="outline" className="border-border border-destructive text-destructive hover:bg-destructive/10">
              Sign Out All Devices
            </Button>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Notifications</h2>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Task Assignments', description: 'Get notified when assigned to tasks' },
            { label: 'Task Updates', description: 'Get notified when tasks are updated' },
            { label: 'Comments', description: 'Get notified when someone comments on your tasks' },
            { label: 'Team Activity', description: 'Get notified about team activity' },
          ].map((notification, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
              <div>
                <p className="font-medium text-foreground">{notification.label}</p>
                <p className="text-sm text-muted-foreground">{notification.description}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
          ))}
        </div>
      </Card>

      {/* Billing */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <CreditCard className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Billing</h2>
        </div>

        <div className="space-y-6">
          <div className="p-4 bg-muted/30 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground mb-2">Current Plan</p>
            <p className="text-2xl font-bold text-foreground mb-4">Professional</p>
            <p className="text-sm text-muted-foreground">$29/month • Renews on March 15, 2024</p>
          </div>

          <Button variant="outline" className="border-border">
            Manage Billing
          </Button>
        </div>
      </Card>
    </div>
  )
}
