#include <TFT_eSPI.h>
#include <SPI.h>
#include "plant_pal_icons_detailed.h"   // icon bitmaps (wifi, temperature, humidity, air)

// Initialize TFT
TFT_eSPI tft = TFT_eSPI();

// Mock sensor values
int temperature = 24;
int humidity = 55;
String airQuality = "Good";  // Options: "Good", "Moderate", "Bad"

// Icon bitmaps, defined in plant_pal_icons_detailed.h
extern const uint16_t wifi_icon[32 * 32];
extern const uint16_t temp_icon[32 * 32];
extern const uint16_t humidity_icon[32 * 32];
extern const uint16_t air_icon[32 * 32];

void setup() {
  tft.init();
  tft.setRotation(0);
  tft.fillScreen(TFT_BLACK);

  drawUI();
}

void loop() {
  // Future: Update values dynamically
}

void drawUI() {
  tft.fillScreen(TFT_BLACK);

  // === Wi-Fi Icon ===
  tft.pushImage(190, 10, 32, 32, wifi_icon);

  // === Temperature ===
  tft.pushImage(20, 50, 32, 32, temp_icon);
  tft.setTextColor(TFT_WHITE);
  tft.setTextSize(2);
  tft.setCursor(60, 58);
  tft.print(temperature);
  tft.print("°C");

  // === Humidity ===
  tft.pushImage(20, 100, 32, 32, humidity_icon);
  tft.setCursor(60, 108);
  tft.print(humidity);
  tft.print("%");

  // === Air Quality ===
  tft.pushImage(20, 150, 32, 32, air_icon);
  
  // Dynamic color based on air quality
  if (airQuality == "Good") {
    tft.setTextColor(TFT_GREEN);
  } else if (airQuality == "Moderate") {
    tft.setTextColor(TFT_YELLOW);
  } else {
    tft.setTextColor(TFT_RED);
  }

  tft.setCursor(60, 158);
  tft.print(airQuality);

  // === Divider Line ===
  tft.drawLine(20, 200, 220, 200, TFT_WHITE);

  // === Footer ===
  tft.setTextColor(TFT_WHITE);
  tft.setTextSize(2);
  tft.setCursor(60, 210);
  tft.print("Plant Pal V2");
}
