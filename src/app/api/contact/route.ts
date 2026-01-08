import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation/contactSchema';
import { sendContactEmail } from '@/lib/email/sendEmail';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate data
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: validationResult.error.issues,
        },
        { status: 400 }
      );
    }

    const validatedData = validationResult.data;

    // Send email
    await sendContactEmail(validatedData);

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
    });
  } catch (error) {
    console.error('Error sending email:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to send email. Please try again later or contact me directly.',
      },
      { status: 500 }
    );
  }
}
