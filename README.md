# Plant Pal

**A smart plant monitor: sensor modules in the pot and on the shelf, a mobile app with live readings, and text-message alerts when a plant needs care.**

🏆 NJIT Hardware Hackathon 2025 · DragonHacks 2025 (hardware track) · Best Undergraduate Research, Drexel

| Weather station and probe | Probe in a pot |
|---|---|
| ![Plant Pal weather station with round display next to a soil probe with a red status LED](docs/images/weather-station-and-probe.jpg) | ![Plant Pal probe in a houseplant pot, its status LED glowing green](docs/images/probe-in-pot.jpg) |

📄 [Project poster (PDF)](docs/Plant-Pal-poster.pdf)

## How it works

Plant Pal has two kinds of hardware module and a phone app:

- **Indoor probe** (one per plant): sits in the soil, reads soil moisture and light, and shows the plant's status on an RGB LED: green for wet, yellow for moist, red for dry.
- **Weather station**: reads room temperature, humidity and air quality, and shows them with icons on a 1.28" round display.
- **Mobile app**: live sensor readings and charts, care thresholds for each plant type, local weather, and SMS alerts.

The modules talk over **ESP-NOW**, a low-power, peer-to-peer protocol, and the readings reach the app through Firebase. The design is modular, so one weather station can serve five or more plants.

```
 Indoor probes ──┐
 (soil, light)   │ ESP-NOW
                 ├────────► Hub ──► Firebase Realtime Database ──► Mobile app
 Weather station ┘                                         └──► SMS alerts (Twilio)
 (temp, humidity, air)
```

## Hardware

| Part | Used for |
|---|---|
| ESP32 (Seeed XIAO ESP32 in the probe) | Microcontroller and ESP-NOW radio |
| Capacitive soil moisture sensor | Soil moisture |
| LDR | Light level |
| SHT31 | Temperature and humidity |
| MQ-9 | Air quality / gas |
| 1.28" round TFT LCD, SSD1306 OLED | Weather-station display |
| RGB LED | Probe status at a glance |

Enclosures are 3D printed; the STL files are in [`hardware/3d-models`](hardware/3d-models) (`IP_` = indoor probe, `WS_` = weather station).

## Repository layout

```
app/                      React Native (Expo) mobile app
  plant-pal-sms-server/   Express server that sends Twilio SMS alerts
firmware/
  probe/                  Indoor probe: soil + light readings, RGB status LED (XIAO ESP32)
  display-ui/             Weather-station screen: round TFT layout with icons (TFT_eSPI)
  oled-test/              OLED bring-up test (SSD1306)
hardware/3d-models/       Printable enclosure parts (STL)
docs/                     Poster and photos
```

The firmware here covers the probe and the weather-station screen; `display-ui` draws the screen layout with sample values. The ESP-NOW hub code isn't included in this repository.

## Run the app

```bash
cd app
npm install
cp .env.example .env    # then fill in your Firebase values
npx expo start
```

You need a Firebase project with Realtime Database enabled. The app reads sensor data in this shape:

```json
{
  "sensor_data": {
    "<timestamp>": { "moisture": 0, "temperature": 0, "light": 0, "timestamp": 0 }
  }
}
```

**SMS alerts:**

```bash
cd app/plant-pal-sms-server
npm install express twilio
TWILIO_ACCOUNT_SID=... TWILIO_AUTH_TOKEN=... TWILIO_PHONE_NUMBER=... node server.js
```

## Flash the firmware

Open a sketch folder in the Arduino IDE with the ESP32 board package installed.

- `firmware/probe`: board **Seeed XIAO ESP32** (choose your variant); no extra libraries.
- `firmware/display-ui`: library **TFT_eSPI**, configured for your round display's driver and pins in its `User_Setup.h`.
- `firmware/oled-test`: libraries **Adafruit SSD1306** and **Adafruit GFX**.

## What's next

- Better machine-learning model for predicting plant care
- More app controls and analytics
- Custom compact PCBs
- Automatic watering
- Scaling from houseplants to greenhouse monitoring

## Built with

ESP32 · C/C++ · ESP-NOW · React Native · Expo · TypeScript · Firebase · Twilio · 3D printing

Built by Vedita Choudhary. MIT License.
