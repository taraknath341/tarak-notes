export default (message) => `
   <!doctype html>
   <html lang="en">
      <head>
         <meta charset="UTF-8" />
         <meta name="viewport" content="width=device-width, initial-scale=1.0" />
         <title>Verification Code</title>
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f7; color: #333333">
         <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f7; padding: 20px">
            <tr>
               <td align="center">
                  <table
                     width="100%"
                     max-width="500px"
                     cellpadding="0"
                     cellspacing="0"
                     style="
                        max-width: 500px;
                        background-color: #ffffff;
                        border-radius: 8px;
                        padding: 30px;
                        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
                     "
                  >
                     <!-- Header / App Name -->
                     <tr>
                        <td
                           style="
                              font-size: 20px;
                              font-weight: bold;
                              color: #111827;
                              padding-bottom: 16px;
                              border-bottom: 1px solid #eeeeee;
                           "
                        >
                           Tarak Notes
                        </td>
                     </tr>

                     <!-- Main Body -->
                     <tr>
                        <td style="padding-top: 20px; font-size: 15px; line-height: 1.6; color: #4b5563">
                           Hello,<br /><br />
                           Use the verification code below to complete your sign-in process. This code is valid for
                           <strong>1 minutes</strong>.
                        </td>
                     </tr>

                     <!-- OTP Box -->
                     <tr>
                        <td align="center" style="padding: 24px 0">
                           <div
                              style="
                                 display: inline-block;
                                 background-color: #f3f4f6;
                                 border: 1px solid #d1d5db;
                                 border-radius: 6px;
                                 padding: 14px 28px;
                                 font-size: 28px;
                                 font-weight: bold;
                                 letter-spacing: 6px;
                                 color: #111827;
                              "
                           >
                              ${message}
                           </div>
                        </td>
                     </tr>

                     <!-- Security Notice -->
                     <tr>
                        <td style="font-size: 13px; line-height: 1.5; color: #6b7280; padding-bottom: 20px">
                           For your security, never share this code with anyone. If you did not request this verification code,
                           you can safely ignore this email.
                        </td>
                     </tr>

                     <!-- Footer -->
                     <tr>
                        <td
                           style="
                              border-top: 1px solid #eeeeee;
                              padding-top: 16px;
                              font-size: 12px;
                              color: #9ca3af;
                              text-align: center;
                           "
                        >
                           Sent by Tarak Notes &bull; Tarak Program
                        </td>
                     </tr>
                  </table>
               </td>
            </tr>
         </table>
      </body>
   </html>
`;
