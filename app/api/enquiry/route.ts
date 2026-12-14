import { NextRequest, NextResponse } from 'next/server';

interface EnquiryPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  serviceRequired?: unknown;
  message?: unknown;
}

const MAX_BODY_BYTES = 16 * 1024;

function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

function noStoreJson(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function POST(req: NextRequest) {
  try {
    const contentLength = Number(req.headers.get('content-length') || '0');
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return noStoreJson({ error: 'Enquiry payload is too large.' }, 413);
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return noStoreJson({ error: 'Enquiry payload is too large.' }, 413);
    }

    const parsed: unknown = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return noStoreJson({ error: 'Invalid enquiry payload format.' }, 400);
    }

    const body = parsed as EnquiryPayload;
    const fullName = sanitizeText(body.fullName);
    const phone = sanitizeText(body.phone);
    const email = sanitizeText(body.email);
    const serviceRequired = sanitizeText(body.serviceRequired);
    const message = sanitizeText(body.message);

    if (fullName.length < 2 || fullName.length > 120) {
      return noStoreJson(
        { error: 'Please provide your full name (2 to 120 characters).' },
        400
      );
    }

    const normalizedPhone = phone.replace(/[\s\-()]/g, '');
    if (phone.length > 24 || !/^\+?[0-9]{10,14}$/.test(normalizedPhone)) {
      return noStoreJson({ error: 'Please provide a valid phone number.' }, 400);
    }

    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return noStoreJson({ error: 'Please provide a valid email address.' }, 400);
    }

    if (serviceRequired.length < 2 || serviceRequired.length > 200) {
      return noStoreJson({ error: 'Please select the service required.' }, 400);
    }

    if (message.length < 5 || message.length > 2000) {
      return noStoreJson(
        { error: 'Please provide a brief message (5 to 2000 characters).' },
        400
      );
    }

    const referenceId = `MCW-${Date.now().toString(36).toUpperCase()}`;

    return noStoreJson({
      success: true,
      referenceId,
      message: 'Thank you. Our team will contact you shortly.',
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return noStoreJson(
      { error: 'Invalid enquiry payload. Please verify your inputs and try again.' },
      400
    );
  }
}
