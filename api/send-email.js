export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All required fields must be filled.' });
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'Portfolio Contact', email: 'diksurasenath@gmail.com' },
        to: [{ email: 'diksurasenath@gmail.com', name: 'Diksura' }],
        replyTo: { email: email, name: name },
        subject: `Portfolio Message: ${subject || 'New Inquiry'}`,
        htmlContent: `
          <h3>New Message from Your Portfolio</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      })
    });

    if (response.ok) {
      return res.status(200).json({ success: true, message: 'Email sent successfully!' });
    } else {
      return res.status(500).json({ success: false, error: 'Failed to send email.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: 'Server error.' });
  }
}