import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const HOST = process.env.SMTP_HOST
const PORT = process.env.SMTP_PORT
const USER = process.env.SMTP_USER
const PASS = process.env.SMTP_PASS

export async function POST(request: Request) {
  const { name, email, represent, collaboration, idea, social, observations } = await request.json()

  if (!name || !email || !represent || !collaboration || !idea) {
    return NextResponse.json({ success: false, error: 'Faltan campos requeridos' }, { status: 400 })
  }

  const body = `
    <div style="font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 30px;">
      <div style="max-width: 600px; margin: auto; background: white; border-radius: 8px; padding: 30px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
        <h2 style="color: #0a4b78; margin-top: 0;">🤝 Solicitud de Colaboración</h2>

        <p><strong>📛 Nombre:</strong> ${name}</p>
        <p><strong>📧 Email:</strong> ${email}</p>
        <p><strong>🏢 Representa a:</strong> ${represent}</p>
        <p><strong>🤔 Tipo de colaboración:</strong> ${collaboration}</p>
        <p><strong>💡 Idea:</strong> ${idea}</p>

        ${social ? `<p><strong>🌐 Redes sociales:</strong> ${social}</p>` : ''}
        ${observations ? `<p><strong>📝 Observaciones:</strong> ${observations}</p>` : ''}

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;" />

        <footer style="font-size: 0.9em; color: #888; text-align: center;">
          Este mensaje fue enviado desde el formulario de contacto de <strong>Voces Sin Límite</strong>.
        </footer>
      </div>
    </div>
  `

  const transporter = nodemailer.createTransport({
    host: HOST,
    port: Number(PORT),
    secure: Number(PORT) === 465,
    auth: {
      user: USER,
      pass: PASS,
    },
  } as nodemailer.TransportOptions)

  try {
    const info = await transporter.sendMail({
      from: '"Voces Sin Limite" <no-reply@omarvocessinlimite.com>',
      to: 'omar.voces.yt@gmail.com',
      replyTo: 'omar.voces.yt@gmail.com',
      subject: `Colaboración de ${name}`,
      html: body,
    })
    return NextResponse.json({ success: true, messageId: info.messageId })
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 })
  }
}
