import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // Format the message for Discord
    const discordMessage = {
      embeds: [{
        title: '📨 New Contact Form Message',
        color: 0x8b572a, // Warm brown color
        fields: [
          {
            name: '👤 From',
            value: name,
            inline: true
          },
          {
            name: '📧 Email',
            value: email,
            inline: true
          },
          {
            name: '💬 Message',
            value: message
          }
        ],
        footer: {
          text: 'Sent from your blog contact form'
        },
        timestamp: new Date().toISOString()
      }]
    };

    // Send to Discord
    const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

    const response = await fetch(DISCORD_WEBHOOK_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(discordMessage),
    });

    if (!response.ok) {
      throw new Error('Failed to send message to Discord');
    }

    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Failed to send message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
} 