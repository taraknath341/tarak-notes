import emailOTP from "../views/email-otp.html.js";

async function sendEmail(email, otp) {
   const { ok } = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
         "api-key": process.env.BREVO_API_KEY,
         "Content-Type": "application/json",
      },
      body: JSON.stringify({
         name: "Campaign sent via the API",
         subject: "Tarak Notes - One Time Password",
         sender: {
            name: "Tarak Program",
            email: "noreply@tarak.nx.kg",
         },
         to: [
            {
               email,
            },
         ],
         htmlContent: emailOTP(otp),
      }),
   });
   return ok;
}

// export default sendEmail;

export default (whatsappN, countryCode, message) => {
   console.log(whatsappN, countryCode, message);
};

// const data = await sendEmail("taraknath341@yahoo.com", "123456");
// console.log(data);
