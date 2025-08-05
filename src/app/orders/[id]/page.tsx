import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, User, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { mockOrders } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.orderId === params.id);

  if (!order) {
    notFound();
  }

  const orderDate = new Date(order.orderDate);
  const formattedDate = formatDate(orderDate);
  const formattedDateTime = orderDate.toLocaleString();


  return (
    <div className="mx-auto grid max-w-4xl gap-4">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon" className="h-7 w-7">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Order Details
        </h1>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-start bg-muted/50">
          <div className="grid gap-0.5">
            <CardTitle className="group flex items-center gap-2 text-lg">
              Order ID: <span className="font-mono text-base">{order.orderId}</span>
            </CardTitle>
            <CardDescription>
              Date: {formattedDateTime}
            </CardDescription>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1" asChild>
                <a href={order.invoiceFileUrl} download>
                    <Download className="h-3.5 w-3.5" />
                    <span className="lg:sr-only xl:not-sr-only xl:whitespace-nowrap">
                        Download Invoice
                    </span>
                </a>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 text-sm">
            <div className="grid gap-3">
                <div className="font-semibold">Customer Information</div>
                <dl className="grid gap-3">
                    <div className="flex items-center justify-between">
                        <dt className="text-muted-foreground flex items-center gap-2"><User className="h-4 w-4" /> Customer</dt>
                        <dd>{order.customerName}</dd>
                    </div>
                </dl>
            </div>
            <Separator className="my-4" />
            <div className="grid gap-3">
                <div className="font-semibold">Order Summary</div>
                <dl className="grid gap-3">
                    <div className="flex items-center justify-between">
                        <dt className="text-muted-foreground flex items-center gap-2"><DollarSign className="h-4 w-4" /> Order Amount</dt>
                        <dd className="font-semibold">${order.orderAmount.toFixed(2)}</dd>
                    </div>
                </dl>
            </div>
        </CardContent>
        <CardFooter className="flex flex-row items-center border-t bg-muted/50 px-6 py-3">
            <div className="text-xs text-muted-foreground">
                Last updated on <time dateTime={order.orderDate}>{formattedDate}</time>
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
