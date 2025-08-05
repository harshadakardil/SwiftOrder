'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const orderSchema = z.object({
  customerName: z.string().min(3, { message: "Customer name must be at least 3 characters." }),
  orderAmount: z.coerce.number().positive({ message: "Order amount must be a positive number." }),
});

export type State = {
  errors?: {
    customerName?: string[];
    orderAmount?: string[];
    invoiceFile?: string[];
  };
  message?: string | null;
}

export async function createOrder(prevState: State, formData: FormData) {
  const validatedFields = orderSchema.safeParse({
    customerName: formData.get('customerName'),
    orderAmount: formData.get('orderAmount'),
  });
  
  const invoiceFile = formData.get('invoiceFile') as File;

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to create order. Please check the fields.',
    };
  }

  if (!invoiceFile || invoiceFile.size === 0 || invoiceFile.type !== 'application/pdf') {
     return {
       errors: {
         invoiceFile: ['Please upload a valid PDF invoice.'],
       },
       message: 'Failed to create order. Please check the invoice file.',
     }
  }

  // Simulate API call and S3 upload
  console.log('Creating order with data:', validatedFields.data);
  console.log('Uploading invoice:', invoiceFile.name);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  redirect('/?created=true');
}
