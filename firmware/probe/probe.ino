// Pin Definitions (Seeed XIAO ESP32)
#define LDR_PIN          D1
#define SOIL_PIN         D2

#define LED_RED_PIN      D3
#define LED_GREEN_PIN    D4
#define LED_BLUE_PIN     D5

void setLEDColor(bool blue, bool red, bool green);

void setup() {
  Serial.begin(115200);

  pinMode(LDR_PIN, INPUT);
  pinMode(SOIL_PIN, INPUT);

  pinMode(LED_RED_PIN, OUTPUT);
  pinMode(LED_GREEN_PIN, OUTPUT);
  pinMode(LED_BLUE_PIN, OUTPUT);
}

void loop() {
  int soilValue = analogRead(SOIL_PIN);
  int lightValue = analogRead(LDR_PIN);

  // --- Soil Moisture Logic ---
  String soilStatus;
  if (soilValue > 1300) {
    soilStatus = "Dry";
    setLEDColor(LOW, LOW, HIGH);     // Red
  } else if (soilValue > 1100) {
    soilStatus = "Moist";
    setLEDColor(LOW, HIGH, HIGH);    // Yellow
  } else {
    soilStatus = "Wet";
    setLEDColor(HIGH, LOW, LOW);     // Green
  }

  // --- Serial Output ---
  Serial.print("Soil: ");
  Serial.print(soilValue);
  Serial.print(" (");
  Serial.print(soilStatus);
  Serial.print("), Light: ");
  Serial.println(lightValue);

  delay(2000);  // Update every 2 seconds
}

void setLEDColor(bool blue, bool red, bool green) {
  digitalWrite(LED_RED_PIN, red);
  digitalWrite(LED_GREEN_PIN, green);
  digitalWrite(LED_BLUE_PIN, blue);
}
