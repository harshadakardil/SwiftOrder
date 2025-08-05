'use client';

import Link from 'next/link';
import { useFormState, useFormStatus } from 'react-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createOrder, type State } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Create Order
    </Button>
  );
}

export default function CreateOrderPage() {
  const initialState: State = { message: null, errors: {} };
  const [state, dispatch] = useFormState(createOrder, initialState);

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div className="flex items-center gap-4">
         <Button asChild variant="outline" size="icon" className="h-7 w-7">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Create New Order
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
          <CardDescription>
            Fill in the details below to create a new order.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                name="customerName"
                type="text"
                className="w-full"
                placeholder="John Doe"
                aria-describedby="customerName-error"
                required
              />
              {state.errors?.customerName && (
                <div id="customerName-error" aria-live="polite" className="text-sm font-medium text-destructive">
                  {state.errors.customerName.map((error: string) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              )}
            </div>
            <div className="grid gap-3">
              <Label htmlFor="orderAmount">Order Amount</Label>
              <Input
                id="orderAmount"
                name="orderAmount"
                type="number"
                step="0.01"
                className="w-full"
                placeholder="99.99"
                aria-describedby="orderAmount-error"
                required
              />
               {state.errors?.orderAmount && (
                <div id="orderAmount-error" aria-live="polite" className="text-sm font-medium text-destructive">
                  {state.errors.orderAmount.map((error: string) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              )}
            </div>
            <div className="grid gap-3">
              <Label htmlFor="invoiceFile">Upload Invoice (PDF)</Label>
              <Input 
                id="invoiceFile" 
                name="invoiceFile" 
                type="file" 
                accept="application/pdf"
                aria-describedby="invoiceFile-error"
                required
              />
               {state.errors?.invoiceFile && (
                <div id="invoiceFile-error" aria-live="polite" className="text-sm font-medium text-destructive">
                  {state.errors.invoiceFile.map((error: string) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              )}
            </div>
            {state.message && (
               <div aria-live="polite" className="text-sm font-medium text-destructive">
                 <p>{state.message}</p>
               </div>
            )}
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
