import { NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function POST(req: Request) {
  const { email, DonationAmount, UserName } = await req.json();

  const msg = {
    to: email,
    from: 'info@adoptafin.org',
    templateId: 'd-851a58dffa7f4de49c27d012f9829aa9',
    dynamicTemplateData: {
      UserName: UserName || 'Valued Supporter',
      DonationAmount: DonationAmount || 0,
    },
  };

  console.log(`Sending email to: ${email} with amount: ${DonationAmount}`);

  try {
    await sgMail.send(msg);
    return NextResponse.json({ message: 'Email sent with template!' });
  } catch (error) {
    console.error('SendGrid error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
