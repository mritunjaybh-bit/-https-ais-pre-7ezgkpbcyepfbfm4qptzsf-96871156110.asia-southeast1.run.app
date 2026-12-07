import type { Request, Response } from 'express';
import { getDbSubscribers, addDbSubscriber, getDbOrders, DatabaseNotConfiguredError } from './_lib/db.js';

export default async function handler(req: any, res: any) {
  return subscribersHandler(req, res);
}

export async function subscribersHandler(req: Request, res: Response) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  req.body = body || {};

  // GET /api/subscribers - View or Export subscribers
  if (req.method === 'GET') {
    try {
      const subscribers = await getDbSubscribers();

      // Check if CSV export is requested
      if (req.query.format === 'csv') {
        const orders = (await getDbOrders()) || [];

        const csvRows = [
          'ID,Email,Phone,Product of Interest,Consent,Created At,Order Status,Orders Placed,Total Spent (INR),Source,Discount Code',
          ...subscribers.map((s) => {
            const sEmail = (s.email || '').trim().toLowerCase();
            const customerOrders = orders.filter(
              (o: any) => (o.customerEmail || '').trim().toLowerCase() === sEmail
            );
            const hasOrdered = customerOrders.length > 0;
            const orderCount = customerOrders.length;
            const totalSpent = customerOrders.reduce(
              (sum: number, o: any) => (o.status !== 'Cancelled' ? sum + (Number(o.finalTotalINR) || 0) : sum),
              0
            );
            const statusText = hasOrdered ? 'Converted Customer' : 'Lead (Not yet ordered)';
            const phoneVal = (s.phone || '').replace(/"/g, '""');
            const interestVal = (s.interest || '').replace(/"/g, '""');
            const consentVal = s.consent ? 'Yes' : 'No';
            return `"${s.id}","${s.email}","${phoneVal}","${interestVal}","${consentVal}","${s.createdAt}","${statusText}","${orderCount}","₹${totalSpent}","${s.source || ''}","${s.discountCode || ''}"`;
          }),
        ].join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="caphe_subscribers.csv"');
        return res.status(200).send(csvRows);
      }

      return res.status(200).json({
        success: true,
        count: subscribers.length,
        subscribers,
      });
    } catch (err: any) {
      if (err instanceof DatabaseNotConfiguredError || err?.message === 'database not configured') {
        return res.status(503).json({ error: 'database not configured' });
      }
      return res.status(500).json({ error: 'Failed to retrieve subscribers' });
    }
  }

  // POST /api/subscribers - Submit new subscriber or waitlist entry
  if (req.method === 'POST') {
    try {
      const rawEmail = req.body.email;
      const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
      const source =
        typeof req.body.source === 'string' && req.body.source.trim()
          ? req.body.source.trim().slice(0, 64)
          : 'waitlist';
      const discountCode =
        typeof req.body.discountCode === 'string' ? req.body.discountCode.trim().slice(0, 32) : '';
      const rawPhone =
        typeof req.body.phone === 'string'
          ? req.body.phone.trim()
          : typeof req.body.phone === 'number'
          ? String(req.body.phone).trim()
          : '';
      const interest =
        typeof req.body.interest === 'string' && req.body.interest.trim()
          ? req.body.interest.trim().slice(0, 160)
          : undefined;
      const consent = req.body.consent === true || req.body.consent === 'true';

      // Strict email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email || email.length > 254 || !emailRegex.test(email)) {
        return res.status(400).json({
          error: 'Please enter a valid email address.',
        });
      }

      // Indian mobile number validation (optional field unless provided; accepts +91 / 91 / 0 + 10 digits starting 6-9)
      let normalizedPhone: string | undefined = undefined;
      if (rawPhone) {
        const digitsOnly = rawPhone.replace(/[\s\-().+]/g, '');
        if (!/^\d+$/.test(digitsOnly)) {
          return res.status(400).json({
            error: 'Please enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).',
          });
        }
        let tenDigits = digitsOnly;
        if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
          tenDigits = digitsOnly.slice(2);
        } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
          tenDigits = digitsOnly.slice(1);
        }
        if (!/^[6-9]\d{9}$/.test(tenDigits)) {
          return res.status(400).json({
            error: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
          });
        }
        normalizedPhone = `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`;
      }

      if (source.toLowerCase().includes('waitlist') && !consent) {
        return res.status(400).json({
          error: 'Please tick the consent box to receive launch notifications.',
        });
      }

      const rawTs = typeof req.body.consentTimestamp === 'string' ? req.body.consentTimestamp.trim() : '';
      const parsedTs = rawTs && !Number.isNaN(Date.parse(rawTs)) ? new Date(rawTs).toISOString() : undefined;
      const consentTimestamp = consent ? parsedTs || new Date().toISOString() : undefined;

      const { subscriber, isNew } = await addDbSubscriber({
        email,
        source,
        discountCode: discountCode || undefined,
        phone: normalizedPhone,
        interest,
        consent,
        consentTimestamp,
      });

      return res.status(200).json({
        success: true,
        isNew,
        message: isNew
          ? 'You have been registered on the waitlist!'
          : 'You are already registered on the waitlist. Your preferences have been updated!',
        subscriber: {
          id: subscriber.id,
          email: subscriber.email,
          phone: subscriber.phone,
          interest: subscriber.interest,
          consent: subscriber.consent,
          consentTimestamp: subscriber.consentTimestamp,
          createdAt: subscriber.createdAt,
        },
      });
    } catch (err: any) {
      if (err instanceof DatabaseNotConfiguredError || err?.message === 'database not configured') {
        return res.status(503).json({ error: 'database not configured' });
      }
      console.error('[Subscribers POST Error]:', err?.code || err?.name || 'WRITE_FAILED', err?.message || '');
      return res.status(500).json({
        error: 'Unable to register your waitlist entry at this moment. Please try again shortly.',
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
