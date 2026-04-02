import dotenv from "dotenv";

dotenv.config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhoneNumber = process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886";

if (!accountSid || !authToken) {
  console.log("Twilio credentials missing. WhatsApp notifications are disabled.");
}

export const sendAppointmentWhatsApp = async (userPhone, docName, date, time) => {
  if (!accountSid || !authToken) {
    console.log("Skipping WhatsApp notification due to missing Twilio credentials.");
    return false;
  }

  try {
    let formattedPhone = userPhone.replace(/\D/g, ""); 
    if (formattedPhone.length === 10) {
      formattedPhone = "91" + formattedPhone; 
    }
    
    const toPhoneNumber = `whatsapp:+${formattedPhone}`;
    const message = `Hello! Your appointment with ${docName} on ${date} at ${time} has been successfully booked.`;

    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    
    const params = new URLSearchParams();
    params.append('To', toPhoneNumber);
    params.append('From', fromPhoneNumber);
    params.append('Body', message);

    const auth = Buffer.from(`${accountSid}:${authToken}`).toString('base64');

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params
    });

    const data = await response.json();

    if (response.ok) {
      console.log("WhatsApp message sent successfully. SID:", data.sid);
      return true;
    } else {
      console.error("Twilio API Error:", data.message);
      return false;
    }
  } catch (error) {
    console.error("Error sending WhatsApp notification:", error);
    return false;
  }
};
