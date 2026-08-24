export interface EmailPayload {
  name: string;
  email: string;
  message: string;
}

/**
 * Zero-Setup Direct Email Delivery Service
 * Sends messages directly to Mahak's email: mahakurjane246@gmail.com
 */
export async function sendContactEmail({
  name,
  email,
  message,
}: EmailPayload): Promise<{ success: boolean; message: string }> {
  const targetEmail = 'mahakurjane246@gmail.com';

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        _subject: `Portfolio Contact from ${name.trim()}`,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const result = await response.json();

    if (response.ok && (result.success === 'true' || result.success === true || result.message)) {
      return { success: true, message: 'Message sent successfully!' };
    }

    // Fallback: If formsubmit returned status OK
    if (response.ok) {
      return { success: true, message: 'Message sent successfully!' };
    }

    throw new Error(result.message || 'Failed to deliver message.');
  } catch (error) {
    console.error('Email delivery error:', error);
    throw new Error('Failed to send message. Please try again.');
  }
}
