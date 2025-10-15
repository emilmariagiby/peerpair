import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetLink = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: email,
      subject: 'Reset Your StudyBloom Password 🌷',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body { 
                    font-family: 'Arial', sans-serif; 
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    margin: 0;
                    padding: 20px;
                }
                .container { 
                    max-width: 600px; 
                    margin: 0 auto; 
                    background: white; 
                    border-radius: 16px; 
                    overflow: hidden; 
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                .header { 
                    background: linear-gradient(135deg, #8B5CF6, #EC4899); 
                    padding: 50px 40px; 
                    text-align: center; 
                    color: white; 
                }
                .content { 
                    padding: 50px 40px; 
                }
                .button { 
                    background: linear-gradient(135deg, #8B5CF6, #EC4899);
                    color: white; 
                    padding: 16px 32px; 
                    text-decoration: none; 
                    border-radius: 50px; 
                    display: inline-block; 
                    font-weight: bold; 
                    margin: 30px 0; 
                    font-size: 16px;
                    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
                }
                .footer { 
                    background: #f8fafc; 
                    padding: 30px; 
                    text-align: center; 
                    color: #64748b; 
                    font-size: 14px; 
                    border-top: 1px solid #e2e8f0;
                }
                .code { 
                    background: #f1f5f9; 
                    padding: 15px; 
                    border-radius: 8px; 
                    margin: 20px 0; 
                    word-break: break-all;
                    font-family: 'Courier New', monospace;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="margin: 0; font-size: 42px; font-weight: 800;">StudyBloom🌷</h1>
                    <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 18px;">Find your perfect study buddy</p>
                </div>
                
                <div class="content">
                    <h2 style="color: #1f2937; margin-top: 0; font-size: 28px;">Password Reset Request</h2>
                    <p style="color: #4b5563; line-height: 1.6; font-size: 16px;">
                        Hello! We received a request to reset your password for your StudyBloom account. 
                        Click the button below to create a new password.
                    </p>
                    
                    <div style="text-align: center;">
                        <a href="${resetLink}" class="button">
                            🔐 Reset Your Password
                        </a>
                    </div>
                    
                    <p style="color: #6b7280; font-size: 14px; text-align: center;">
                        This link will expire in 1 hour. If you didn't request a password reset, 
                        you can safely ignore this email.
                    </p>
                    
                    <div style="text-align: center; margin-top: 30px;">
                        <p style="color: #9ca3af; font-size: 12px;">
                            Or copy and paste this URL in your browser:
                        </p>
                        <div class="code">
                            ${resetLink}
                        </div>
                    </div>
                    
                    <p style="color: #6b7280; font-size: 14px; margin-bottom: 0; text-align: center;">
                        Happy studying! 🌟<br>
                        <strong>The StudyBloom Team</strong> 🌷
                    </p>
                </div>
                
                <div class="footer">
                    <p style="margin: 0;">
                        © 2024 StudyBloom. All rights reserved.<br>
                        Building better study communities together.
                    </p>
                </div>
            </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error('❌ Error sending email:', error);
      return false;
    }

    console.log('✅ Password reset email sent to:', email);
    console.log('📧 Email ID:', data?.id);
    return true;
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return false;
  }
}