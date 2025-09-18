import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  smsConsent: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    
    // Validate required fields
    if (!body.name || !body.phone || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate SMS consent
    if (!body.smsConsent) {
      return NextResponse.json(
        { error: 'SMS consent is required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = body.phone.replace(/[\s\-\(\)]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // Log the submission (in production, you would save to database or send to CRM)
    console.log('Contact form submission:', {
      name: body.name,
      phone: body.phone,
      email: body.email,
      message: body.message,
      smsConsent: body.smsConsent,
      timestamp: new Date().toISOString()
    });

    // In a real application, you would:
    // 1. Save to database
    // 2. Send to CRM (HubSpot, Salesforce, etc.)
    // 3. Send notification email
    // 4. Send SMS confirmation (if consent given)
    
    // For now, we'll simulate a successful submission
    // You can integrate with services like:
    // - Zapier webhooks
    // - HubSpot API
    // - Salesforce API
    // - Custom CRM system

    // Example webhook integration (uncomment and configure as needed):
    /*
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: body.name,
          phone: body.phone,
          email: body.email,
          message: body.message,
          smsConsent: body.smsConsent,
          source: 'website',
          timestamp: new Date().toISOString()
        }),
      });
    }
    */

    return NextResponse.json(
      { 
        message: 'Form submitted successfully',
        success: true 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
