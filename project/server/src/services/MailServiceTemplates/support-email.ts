import { SafeUser } from "../../dtos/userDTO";

export default function GenerateSupportEmail(
  user: SafeUser,
  subject: string,
  description: string,
  urgent: string
) {
  const priority = {
    normal: `<span style="display: inline-block; margin-left: 5px; padding: 4px 10px; border-radius: 4px; font-size: 13px; font-weight: 600; background-color: #FFF8E1; color: #F57C00;">Priority: Normal</span>`,
    urgent: `<span style="display: inline-block; margin-left: 5px; padding: 4px 10px; border-radius: 4px; font-size: 13px; font-weight: 600; background-color: #FFEBEE; color: #D32F2F; border: 1px solid #FFCDD2;">Priority: URGENT</span>`,
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Take-A-Vote Support Request</title>
</head>
<body style="margin: 0; padding: 0; padding-top: 5vh; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f5f5f5; color: #333333; line-height: 1.6;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 700px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        <!-- Header -->
        <tr>
            <td style="background-color: #00BFA5; padding: 20px 30px;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                        <td>
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">Take-A-Vote Support Request</h1>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>

        <!-- Request Subject -->
        <tr>
            <td style="padding: 25px 30px 0 30px;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                        <td width="120" style="font-size: 18px; color: #555555; font-weight: 600; vertical-align: top;">Subject:</td>
                        <td style="font-size: 16px; font-weight: 600; color: #333333;">${subject}</td>
                    </tr>
                </table>
                <div style="height: 1px; background-color: #eeeeee; margin: 20px 0;"></div>
            </td>
        </tr>
        
        <!-- Request Summary -->
        <tr>
            <td style="background-color: #f9f9f9; padding: 15px 30px; border-bottom: 1px solid #eeeeee;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                        <td>
                            <span style="font-size: 14px; color: #666666;">Submitted on:</span>
                            <span style="font-size: 14px; font-weight: 500;">${new Date()
                              .toString()
                              .slice(4, 33)}</span>
                        </td>
                        <td align="right">
                            ${
                              urgent === "Yes"
                                ? priority.urgent
                                : priority.normal
                            }
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        
        <!-- Request Description -->
        <tr>
            <td style="padding: 30px 30px 20px 30px;">
                <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #444444; font-weight: 600;">Request Description</h2>
                <div style="background-color: #f5f5f5; border-left: 4px solid #00BFA5; padding: 15px; margin-bottom: 25px; border-radius: 0 4px 4px 0;">
                    <p style="margin: 0; font-size: 15px; color: #333333;">${description}</p>
                </div>
            </td>
        </tr>
        
        <!-- User Information -->
        <tr>
            <td style="padding: 0 30px 30px 30px;">
                <h2 style="margin: 0 0 15px 0; font-size: 18px; color: #444444; font-weight: 600; padding-top: 20px; border-top: 1px solid #eeeeee;">User Information</h2>
                
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: separate; border-spacing: 0 8px;">
                    <tr>
                        <td width="150" style="font-size: 14px; color: #666666; vertical-align: top;">User name:</td>
                        <td style="font-size: 15px; font-weight: 500;">${
                          user.firstName
                        } ${user.lastName}</td>
                    </tr>
                    <tr>
                        <td width="150" style="font-size: 14px; color: #666666; vertical-align: top;">Email address:</td>
                        <td style="font-size: 15px;">
                            <a href="mailto:${
                              user.email
                            }" style="color: #0277BD; text-decoration: none; font-weight: 500;">${
    user.email
  }</a>
                        </td>
                    </tr>
                    <tr>
                        <td width="150" style="font-size: 14px; color: #666666; vertical-align: top;">Role:</td>
                        <td style="font-size: 15px;">${user.role}</td>
                    </tr>
                    <tr>
                        <td width="150" style="font-size: 14px; color: #666666; vertical-align: top;">Request urgent:</td>
                        <td style="font-size: 15px;">
                            <span style="color: #5C6BC0; font-weight: 500;">${urgent}</span>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        
        <!-- Footer -->
        <tr>
            <td style="background-color: #f5f5f5; padding: 20px 30px; text-align: center; border-top: 1px solid #eeeeee;">
                <p style="font-size: 13px; color: #777777; margin: 0 0 10px 0;">This is an automated notification from the Take-A-Vote Support System.</p>
            </td>
        </tr>
    </table>
    
    <!-- Spacer for mobile -->
    <div style="height: 40px;"></div>
</body>
</html>`;
}
