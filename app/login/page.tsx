'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { AlertCircle, KeyRound, Mail } from 'lucide-react';

import { authenticate } from '../lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  const [errorMessage, dispatch] = useFormState(authenticate, undefined);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(56,189,248,0.2),transparent_38%),radial-gradient(circle_at_90%_0%,rgba(45,212,191,0.16),transparent_34%)]" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border/70 bg-card/85 shadow-[0_28px_60px_-40px_hsl(var(--foreground)/0.7)] backdrop-blur-sm md:grid-cols-2">
        <aside className="hidden border-r border-border/70 bg-gradient-to-br from-cyan-50/90 via-white to-emerald-50/90 p-10 md:flex md:flex-col md:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              FINX CRM
            </p>
            <h1 className="mt-5 text-3xl font-bold text-foreground">Mortgage advisory built for teams that move fast.</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Track leads, collaborate on approvals, and keep every advisor focused on the next best action.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-border/70 bg-card/80 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Demo Admin</p>
              <p className="mt-1 text-sm font-semibold text-foreground">ceo@finx.ae</p>
              <p className="text-xs text-muted-foreground">password: admin</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-card/80 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Demo Agent</p>
              <p className="mt-1 text-sm font-semibold text-foreground">agent@finx.ae</p>
              <p className="text-xs text-muted-foreground">password: user</p>
            </div>
          </div>
        </aside>

        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader className="space-y-2 pt-10">
            <CardTitle className="text-center text-2xl font-bold">Sign in to FINX CRM</CardTitle>
            <p className="text-center text-sm text-muted-foreground">Use your advisor credentials to access the platform</p>
          </CardHeader>
          <form action={dispatch}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    required
                    defaultValue="ceo@finx.ae"
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" type="password" name="password" required defaultValue="admin" className="pl-9" />
                </div>
              </div>

              {errorMessage && (
                <div className="flex items-center space-x-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <p>{errorMessage}</p>
                </div>
              )}

              <div className="rounded-xl border border-border/70 bg-muted/45 p-3 text-sm text-muted-foreground md:hidden">
                <p className="font-semibold text-foreground">Demo Credentials</p>
                <p className="mt-1 text-xs">Admin: ceo@finx.ae / admin</p>
                <p className="text-xs">Agent: agent@finx.ae / user</p>
              </div>
            </CardContent>
            <CardFooter className="pb-8">
              <LoginButton />
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" aria-disabled={pending}>
      {pending ? 'Signing in...' : 'Sign in'}
    </Button>
  );
}
