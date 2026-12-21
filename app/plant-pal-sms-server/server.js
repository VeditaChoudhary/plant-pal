const express = require('express');
const twilio = require('twilio');
const app = express();
app.use(express.json());

let latestSensorData = null;

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

app.post('/send-sms', (req, res) => {
  const { phoneNumber, message } = req.body;

  client.messages
    .create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber,
    })
    .then(message => res.json({ success: true, sid: message.sid }))
    .catch(error => res.status(500).json({ error: error.message }));
});

app.listen(3000, () => {
  console.log('SMS Server running on port 3000');
});

app.post('/update-sensor', (req, res) => {
  const { soilMoisture, lightLevel } = req.body;
  latestSensorData = { soilMoisture, lightLevel, timestamp: Date.now() };
  console.log('Received new sensor data:', latestSensorData);
  res.send('Data received');
});

app.get('/get-latest-sensor', (req, res) => {
  res.json(latestSensorData);
});

