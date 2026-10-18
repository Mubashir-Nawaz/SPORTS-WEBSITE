import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import { isValidEmail, isValidPhone } from '@/lib/validation';

const QuoteRequestSchema = z.object({
  quoteType: z.string().optional().default('wholesale'),
  category: z.string().min(1, 'Please select a product category'),
  product: z.string().min(1, 'Product or model is required'),
  quantity: z
    .string()
    .trim()
    .min(1, 'Order quantity is required')
    .refine(
      (val) => {
        const num = parseInt(val.replace(/\D/g, ''), 10);
        return !isNaN(num) && num > 0;
      },
      { message: 'Please enter a valid numeric quantity (e.g. 50, 100, 500)' }
    ),
  customServices: z.string().optional().default(''),
  targetDate: z.string().optional().default(''),
  name: z.string().trim().min(2, 'Contact person name is required (minimum 2 characters)'),
  company: z.string().trim().optional().default('Direct Buyer'),
  email: z
    .string()
    .trim()
    .min(1, 'Business email is required')
    .min(5, 'Email address is too short')
    .max(100, 'Email address cannot exceed 100 characters')
    .refine((val) => isValidEmail(val), {
      message: 'Please enter a valid corporate or business email address (e.g. name@company.com)',
    }),
  country: z.string().trim().min(2, 'Destination country is required'),
  phone: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine((val) => isValidPhone(val), {
      message:
        'Please enter a valid phone or WhatsApp number containing only digits and country code (minimum 7 digits, e.g. +92 335 8020079)',
    }),
  notes: z.string().optional().default(''),
  // Anti-spam honeypot
  _hp_field: z.string().max(0, 'Spam detected').optional(),
  website_trap: z.string().max(0, 'Spam detected').optional(),
});

// Simple in-memory rate limiter (per IP, 10 submissions per hour)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT) {
    return true;
  }

  entry.count++;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim() || 'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          errors: [
            'Too many requests from this address. Please try again later or contact us directly on WhatsApp at +923358020079.',
          ],
        },
        { status: 429 }
      );
    }

    const formData = await request.formData();

    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === 'string') {
        data[key] = value;
      }
    });

    // Check honeypot fields
    if ((data._hp_field && data._hp_field.length > 0) || (data.website_trap && data.website_trap.length > 0)) {
      // Silently accept spam bots to avoid alerting them
      return NextResponse.json({ success: true, message: 'Request received' });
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

    // Handle optional file attachment safely
    const fileEntry = formData.get('file');
    const attachments: Array<{ filename: string; content: Buffer }> = [];
    let attachedFileName = '';

    if (fileEntry && typeof fileEntry === 'object' && 'name' in fileEntry && 'size' in fileEntry) {
      const file = fileEntry as File;
      if (file.size > 0) {
        // Enforce 10MB limit per AGENTS.md
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { success: false, errors: ['Attachment exceeds maximum allowed size of 10MB.'] },
            { status: 400 }
          );
        }

        // Validate allowed extensions (PNG, JPG, PDF, SVG, AI)
        const allowedExtensions = ['.png', '.jpg', '.jpeg', '.pdf', '.svg', '.ai'];
        const fileNameLower = file.name.toLowerCase();
        const hasValidExt = allowedExtensions.some((ext) => fileNameLower.endsWith(ext));

        if (!hasValidExt) {
          return NextResponse.json(
            {
              success: false,
              errors: [
                'Invalid file format. Please upload PNG, JPG, PDF, SVG, or AI files only.',
              ],
            },
            { status: 400 }
          );
        }

        const arrayBuffer = await file.arrayBuffer();
        attachedFileName = file.name;
        attachments.push({
          filename: file.name,
          content: Buffer.from(arrayBuffer),
        });
      }
    }

    // Generate unique RFQ reference
    const year = new Date().getFullYear();
    const randomDocket = Math.floor(10000 + Math.random() * 90000);
    const trackingReference = `EG-${year}-${randomDocket}`;

    const { name, company, email, country, phone, product, quantity, category, notes, quoteType, customServices, targetDate } = parsed.data;

    const isCustom = quoteType === 'custom';
    const typeLabel = isCustom ? 'Custom OEM / Private Label' : 'Catalog Wholesale Quote';

    // Build email HTML
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #0f172a; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 20px;">${typeLabel} — ${trackingReference}</h1>
          <p style="margin: 4px 0 0; opacity: 0.8; font-size: 13px;">Elvantis Global | elvantis.company</p>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: none; padding: 20px; border-radius: 0 0 8px 8px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Inquiry Type:</td><td style="padding: 8px 0; font-weight: 700; color: #0284c7;">${typeLabel}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Contact Name:</td><td style="padding: 8px 0; font-weight: 600;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Company / Club:</td><td style="padding: 8px 0; font-weight: 600;">${company}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Business Email:</td><td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Country / Port:</td><td style="padding: 8px 0;">${country}</td></tr>
            ${phone ? `<tr><td style="padding: 8px 0; color: #64748b;">Phone / WhatsApp:</td><td style="padding: 8px 0;">${phone}</td></tr>` : ''}
            <tr style="border-top: 1px solid #e2e8f0;"><td style="padding: 12px 0 8px; color: #64748b;">Category:</td><td style="padding: 12px 0 8px; font-weight: 600;">${category}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Product / Project:</td><td style="padding: 8px 0; font-weight: 600;">${product}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Quantity (MOQ 50):</td><td style="padding: 8px 0; font-weight: 600;">${quantity}</td></tr>
            ${customServices ? `<tr><td style="padding: 8px 0; color: #64748b;">Customization:</td><td style="padding: 8px 0; font-weight: 600;">${customServices}</td></tr>` : ''}
            ${targetDate ? `<tr><td style="padding: 8px 0; color: #64748b;">Target Timeline:</td><td style="padding: 8px 0;">${targetDate}</td></tr>` : ''}
            ${notes ? `<tr style="border-top: 1px solid #e2e8f0;"><td style="padding: 12px 0 8px; color: #64748b; vertical-align: top;">Notes / Requirements:</td><td style="padding: 12px 0 8px;">${notes.replace(/\n/g, '<br>')}</td></tr>` : ''}
            ${attachedFileName ? `<tr><td style="padding: 8px 0; color: #64748b;">Attachment:</td><td style="padding: 8px 0; font-weight: 600; color: #0284c7;">${attachedFileName}</td></tr>` : ''}
          </table>
          <div style="margin-top: 20px; padding: 12px; background: #f1f5f9; border-radius: 6px; font-size: 12px; color: #64748b;">
            Reference: ${trackingReference} | Submitted: ${new Date().toISOString()}
          </div>
        </div>
      </div>
    `;

    // Send email via SMTP if credentials are configured
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpUser && smtpPass && smtpPass !== 'your-gmail-app-password-here') {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Elvantis Global" <${process.env.SMTP_FROM || 'maratabnawaz1486@gmail.com'}>`,
        to: process.env.SMTP_TO || 'maratabnawaz1486@gmail.com',
        replyTo: email,
        subject: `[${isCustom ? 'CUSTOM OEM' : 'CATALOG'}] Quote Request: ${product} (${quantity} units) — ${company} [${trackingReference}]`,
        html: emailHtml,
        attachments,
      });
    } else {
      console.log('--- [QUOTE REQUEST RECEIVED (SMTP credentials not configured)] ---');
      console.log(`Reference: ${trackingReference}`);
      console.log(JSON.stringify({ ...parsed.data, attachment: attachedFileName || 'none' }, null, 2));
      console.log('To send real emails, set SMTP_USER and SMTP_PASS in .env.local');
    }

    return NextResponse.json({
      success: true,
      reference: trackingReference,
      message: 'Your quote request has been submitted. We will contact you shortly.',
    });
  } catch (error) {
    console.error('Error processing quote submission:', error);
    return NextResponse.json(
      {
        success: false,
        errors: [
          'Failed to send your request. Please contact us directly via WhatsApp at +923358020079 or email maratabnawaz1486@gmail.com.',
        ],
      },
      { status: 500 }
    );
  }
}
