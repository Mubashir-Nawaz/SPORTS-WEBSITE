import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const QuoteRequestSchema = z.object({
  category: z.string().min(1, 'Please select a product category'),
  product: z.string().min(1, 'Target model or product description is required'),
  quantity: z.string().min(1, 'Estimated volume is required'),
  destination: z.string().min(1, 'Destination country or port is required'),
  incoterm: z.string().default('fob'),
  name: z.string().min(2, 'Contact person name is required'),
  company: z.string().min(2, 'Company or club name is required'),
  email: z.string().email('Please enter a valid corporate email address'),
  phone: z.string().optional(),
  notes: z.string().optional(),
  // Anti-spam honeypot
  website_trap: z.string().max(0, 'Spam detected').optional(),
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === 'string') {
        data[key] = value;
      }
    });

    // Check honeypot
    if (data.website_trap && data.website_trap.length > 0) {
      return NextResponse.json({ success: true, message: 'Dossier received' });
    }

    // Validate payload
    const parsed = QuoteRequestSchema.safeParse(data);
    if (!parsed.success) {
      const errorMessages = parsed.error.issues.map((i) => i.message);
      return NextResponse.json(
        { success: false, errors: errorMessages },
        { status: 400 }
      );
    }

    // Handle optional file attachment
    const file = formData.get('file') as File | null;
    let fileName = null;
    if (file && file.size > 0) {
      // 15MB limit
      if (file.size > 15 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, errors: ['Attached file exceeds the 15MB limit'] },
          { status: 400 }
        );
      }
      fileName = file.name;
    }

    // Generate unique RFQ tracking docket
    const year = new Date().getFullYear();
    const randomDocket = Math.floor(10000 + Math.random() * 90000);
    const trackingReference = `RFQ-${year}-EXP-${randomDocket}`;

    // Log inquiry for fulfillment dispatch
    console.log('[COMMERCIAL RFQ RECEIVED]', {
      reference: trackingReference,
      contact: parsed.data.name,
      company: parsed.data.company,
      email: parsed.data.email,
      product: parsed.data.product,
      volume: parsed.data.quantity,
      destination: parsed.data.destination,
      incoterm: parsed.data.incoterm,
      fileName,
    });

    return NextResponse.json({
      success: true,
      reference: trackingReference,
      message: 'Your commercial quotation dossier has been routed to our export sales desk.',
    });
  } catch (error) {
    console.error('Error processing quote submission:', error);
    return NextResponse.json(
      { success: false, errors: ['Internal server error processing quotation. Please contact via WhatsApp or email directly.'] },
      { status: 500 }
    );
  }
}
