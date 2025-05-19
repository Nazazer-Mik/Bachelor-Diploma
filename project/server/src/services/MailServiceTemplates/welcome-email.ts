export default function GenerateWelcomeEmail(
  name: string,
  activationLink: string
) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Take-A-Vote Platform</title>
</head>
<body style="margin: 0; padding: 0; padding-top: 5vh; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f5f5f5; color: #333333; line-height: 1.6;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        <!-- Header -->
        <tr>
            <td style="background-color: #00BFA5; padding: 30px 20px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">Welcome to Take-A-Vote Platform!</h1>
            </td>
        </tr>
        
        <!-- Main Content -->
        <tr>
            <td style="padding: 40px 30px;">
                <p style="font-size: 18px; font-weight: 600; margin-top: 0; margin-bottom: 20px; color: black;">Congratulations ${name},</p>
                
                <p style="font-size: 16px; margin-bottom: 25px; color: black;">You have successfully signed up as a new user on Take-A-Vote platform! We're excited to have you join our community.</p>
                
                <p style="font-size: 16px; margin-bottom: 10px; color: black;">To start using it, you just need to verify your email address.</p>
                
                <!-- Verification Button -->
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 30px 0;">
                    <tr>
                        <td align="center">
                            <a href="${activationLink}" style="background-color: #00BFA5; color: #ffffff; text-decoration: none; padding: 14px 30px; border-radius: 4px; font-weight: 600; display: inline-block; font-size: 16px;">Activate Your Account</a>
                        </td>
                    </tr>
                </table>
                
                <p style="font-size: 14px; color: #666666; margin-bottom: 25px;">If the button doesn't work, you can copy and paste the following link into your browser:</p>
                
                <p style="font-size: 14px; word-break: break-all; background-color: #f5f5f5; padding: 12px; border-radius: 4px; border-left: 4px solid #00BFA5;">
                    <a href="${activationLink}" style="color: #00BFA5; text-decoration: none;">${activationLink}</a>
                </p>
                
                <p style="font-size: 16px; margin-top: 30px; margin-bottom: 5px;">With regards,</p>
                <p style="font-size: 16px; font-weight: 600; margin-top: 0; color: #00BFA5;">Take-A-Vote Team</p>
            </td>
        </tr>
        
        <!-- Footer -->
        <tr>
            <td style="background-color: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eeeeee;">
                <p style="font-size: 14px; color: #777777; margin: 0 0 10px 0;">Please note, this email is automated.</p>
                <p style="font-size: 13px; color: #999999; margin: 0;">© 2025 Take-A-Vote Platform. All rights reserved.</p>
            </td>
        </tr>
    </table>
    
    <!-- Spacer for mobile -->
    <div style="height: 40px;"></div>
</body>
</html>`;
}
