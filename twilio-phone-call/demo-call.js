/**
 * Demo script: Make a CikguAI IVR call via Twilio
 * Usage: node demo-call.js
 */
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioNumber = process.env.TWILIO_PHONE_NUMBER;
const baseUrl = process.env.BASE_URL;

const client = require('twilio')(accountSid, authToken);

async function makeCall() {
    const toNumber = '+918247786284';

    console.log('📞 CikguAI Demo Call');
    console.log(`   From: ${twilioNumber}`);
    console.log(`   To:   ${toNumber}`);
    console.log(`   IVR:  ${baseUrl}/ivr/welcome\n`);

    try {
        const call = await client.calls.create({
            url: `${baseUrl}/ivr/welcome`,
            to: toNumber,
            from: twilioNumber,
            statusCallback: `${baseUrl}/ivr/status`,
            statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
        });

        console.log(`✅ Call initiated! SID: ${call.sid}`);
        console.log(`   Status: ${call.status}`);
        console.log('\n📱 The phone should ring shortly...');
        console.log('   When answered, the CikguAI IVR menu will play.');
    } catch (err) {
        console.error('❌ Call failed:', err.message);
        if (err.code === 21215) {
            console.error('   → The destination number is not verified. Add it at:');
            console.error('     https://console.twilio.com/us1/develop/phone-numbers/manage/verified');
        }
        if (err.code === 21614) {
            console.error('   → The "To" number is not a valid phone number.');
        }
    }
}

makeCall();
