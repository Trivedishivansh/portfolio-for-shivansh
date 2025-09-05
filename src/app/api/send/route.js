// import { EmailTemplate } from '../../../components/EmailTemplate';
import { Resend } from 'resend';

const resend = new Resend(re_MzNv7LBZ_EkefiXuE1PY1wpGZMAkth4BJ);

export async function POST() {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Acme <vandan34@gmail.com>',
      to: ['shivanahtrivedi@gmail.com'],
      subject: 'Hello world',
      react: EmailTemplate({ firstName: 'John' }),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}