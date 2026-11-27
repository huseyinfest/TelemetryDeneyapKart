import serial

PORT = "COM9"
BAUDRATE = 115200

ser = serial.Serial(PORT, BAUDRATE, timeout=1)

print(f"{PORT} baglandi.")
print("MPU6050 verisi okunuyor...\n")

try:
    while True:
        line = ser.readline().decode("utf-8", errors="ignore").strip()

        if not line:
            continue

        try:
            values = line.split(",")

            if len(values) != 7:
                continue

            acc_x = float(values[0])
            acc_y = float(values[1])
            acc_z = float(values[2])

            gyro_x = float(values[3])
            gyro_y = float(values[4])
            gyro_z = float(values[5])

            temperature = float(values[6])

            print(
                f"ACC  X:{acc_x:7.2f}  "
                f"Y:{acc_y:7.2f}  "
                f"Z:{acc_z:7.2f}"
            )

            print(
                f"GYRO X:{gyro_x:7.2f}  "
                f"Y:{gyro_y:7.2f}  "
                f"Z:{gyro_z:7.2f}"
            )

            print(f"TEMP: {temperature:.2f} C")
            print("-" * 55)

        except ValueError:
            # Bozuk/gecersiz satirlari atla
            continue

except KeyboardInterrupt:
    print("\nProgram kapatiliyor...")

finally:
    ser.close()