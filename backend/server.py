import serial
import threading
import time
import math

from flask import Flask, send_from_directory
from flask_socketio import SocketIO


# =========================================================
# AYARLAR
# =========================================================

SERIAL_PORT = "COM9"
BAUD_RATE = 115200

FRONTEND_FOLDER = "../frontend"


# =========================================================
# FLASK
# =========================================================

app = Flask(
    __name__,
    static_folder=FRONTEND_FOLDER
)

socketio = SocketIO(
    app,
    cors_allowed_origins="*"
)


# =========================================================
# SERIAL
# =========================================================

serial_connection = None


def connect_serial():

    global serial_connection

    while True:

        try:

            if (
                serial_connection is None
                or not serial_connection.is_open
            ):

                print(
                    f"[SERIAL] {SERIAL_PORT} baglaniliyor..."
                )

                serial_connection = serial.Serial(
                    SERIAL_PORT,
                    BAUD_RATE,
                    timeout=1
                )

                print(
                    "[SERIAL] Baglanti basarili!"
                )

            return

        except serial.SerialException as error:

            print(
                f"[SERIAL] Baglanti hatasi: {error}"
            )

            time.sleep(2)


# =========================================================
# ORIENTATION
# =========================================================

roll = 0.0
pitch = 0.0

last_time = None

FILTER_ALPHA = 0.98


# =========================================================
# CALIBRATION
# =========================================================

calibrating = False

calibration_samples = []

calibration_start_time = 0

CALIBRATION_DURATION = 1.5


gyro_bias_x = 0.0
gyro_bias_y = 0.0
gyro_bias_z = 0.0


roll_zero = 0.0
pitch_zero = 0.0


# =========================================================
# CALIBRATION SOCKET EVENT
# =========================================================

@socketio.on("calibrate")
def start_calibration():

    global calibrating
    global calibration_samples
    global calibration_start_time

    if calibrating:

        return


    print()
    print("==============================")
    print(" CALIBRATION BASLADI")
    print("==============================")
    print("Sensoru HAREKETSIZ tutun!")
    print()


    calibration_samples = []

    calibration_start_time = time.perf_counter()

    calibrating = True


    socketio.emit(
        "calibration_status",
        {
            "status": "started"
        }
    )


# =========================================================
# SENSOR FUSION
# =========================================================

def calculate_orientation(
    acc_x,
    acc_y,
    acc_z,
    gyro_x,
    gyro_y,
    dt
):

    global roll
    global pitch


    # -----------------------------------------------------
    # Accelerometer
    # -----------------------------------------------------

    accel_roll = math.atan2(
        acc_y,
        acc_z
    )

    accel_pitch = math.atan2(
        -acc_x,
        math.sqrt(
            acc_y * acc_y +
            acc_z * acc_z
        )
    )


    accel_roll = math.degrees(
        accel_roll
    )

    accel_pitch = math.degrees(
        accel_pitch
    )


    # -----------------------------------------------------
    # Gyroscope
    # -----------------------------------------------------

    gyro_x -= gyro_bias_x
    gyro_y -= gyro_bias_y


    gyro_x_deg = math.degrees(
        gyro_x
    )

    gyro_y_deg = math.degrees(
        gyro_y
    )


    # -----------------------------------------------------
    # Gyro integration
    # -----------------------------------------------------

    gyro_roll = (
        roll +
        gyro_x_deg * dt
    )

    gyro_pitch = (
        pitch +
        gyro_y_deg * dt
    )


    # -----------------------------------------------------
    # Complementary Filter
    # -----------------------------------------------------

    roll = (
        FILTER_ALPHA * gyro_roll
        +
        (1 - FILTER_ALPHA) * accel_roll
    )

    pitch = (
        FILTER_ALPHA * gyro_pitch
        +
        (1 - FILTER_ALPHA) * accel_pitch
    )


    return roll, pitch


# =========================================================
# SERIAL READER
# =========================================================

def serial_reader():

    global serial_connection
    global last_time

    global calibrating
    global calibration_samples
    global calibration_start_time

    global gyro_bias_x
    global gyro_bias_y
    global gyro_bias_z

    global roll_zero
    global pitch_zero

    global roll
    global pitch


    while True:

        try:

            connect_serial()


            line = serial_connection.readline().decode(
                "utf-8",
                errors="ignore"
            ).strip()


            if not line:
                continue


            values = line.split(",")


            if len(values) != 7:
                continue


            try:

                acc_x = float(values[0])
                acc_y = float(values[1])
                acc_z = float(values[2])

                gyro_x = float(values[3])
                gyro_y = float(values[4])
                gyro_z = float(values[5])

                temperature = float(values[6])

            except ValueError:

                continue


            # =================================================
            # CALIBRATION
            # =================================================

            if calibrating:

                calibration_samples.append(
                    (
                        acc_x,
                        acc_y,
                        acc_z,
                        gyro_x,
                        gyro_y,
                        gyro_z
                    )
                )


                elapsed = (
                    time.perf_counter()
                    -
                    calibration_start_time
                )


                if elapsed >= CALIBRATION_DURATION:

                    # -----------------------------------------
                    # Gyro bias
                    # -----------------------------------------

                    sample_count = len(
                        calibration_samples
                    )


                    if sample_count > 0:

                        gyro_bias_x = sum(
                            sample[3]
                            for sample in calibration_samples
                        ) / sample_count


                        gyro_bias_y = sum(
                            sample[4]
                            for sample in calibration_samples
                        ) / sample_count


                        gyro_bias_z = sum(
                            sample[5]
                            for sample in calibration_samples
                        ) / sample_count


                        # -------------------------------------
                        # Accelerometer reference
                        # -------------------------------------

                        avg_acc_x = sum(
                            sample[0]
                            for sample in calibration_samples
                        ) / sample_count


                        avg_acc_y = sum(
                            sample[1]
                            for sample in calibration_samples
                        ) / sample_count


                        avg_acc_z = sum(
                            sample[2]
                            for sample in calibration_samples
                        ) / sample_count


                        reference_roll = math.degrees(
                            math.atan2(
                                avg_acc_y,
                                avg_acc_z
                            )
                        )


                        reference_pitch = math.degrees(
                            math.atan2(
                                -avg_acc_x,
                                math.sqrt(
                                    avg_acc_y * avg_acc_y +
                                    avg_acc_z * avg_acc_z
                                )
                            )
                        )


                        # -------------------------------------
                        # Yeni sıfır noktası
                        # -------------------------------------

                        roll = reference_roll
                        pitch = reference_pitch

                        roll_zero = reference_roll
                        pitch_zero = reference_pitch


                        print()
                        print("==============================")
                        print(" CALIBRATION TAMAMLANDI")
                        print("==============================")

                        print(
                            f"Gyro Bias X: "
                            f"{gyro_bias_x:.6f}"
                        )

                        print(
                            f"Gyro Bias Y: "
                            f"{gyro_bias_y:.6f}"
                        )

                        print(
                            f"Gyro Bias Z: "
                            f"{gyro_bias_z:.6f}"
                        )

                        print(
                            f"Zero Roll: "
                            f"{roll_zero:.2f}"
                        )

                        print(
                            f"Zero Pitch: "
                            f"{pitch_zero:.2f}"
                        )

                        print()


                    calibrating = False

                    calibration_samples = []


                    socketio.emit(
                        "calibration_status",
                        {
                            "status": "completed"
                        }
                    )


                continue


            # =================================================
            # ZAMAN
            # =================================================

            current_time = (
                time.perf_counter()
            )


            if last_time is None:

                dt = 0.05

            else:

                dt = (
                    current_time
                    -
                    last_time
                )

                dt = max(
                    0.001,
                    min(dt, 0.1)
                )


            last_time = current_time


            # =================================================
            # ROLL / PITCH
            # =================================================

            current_roll, current_pitch = (
                calculate_orientation(
                    acc_x,
                    acc_y,
                    acc_z,
                    gyro_x,
                    gyro_y,
                    dt
                )
            )


            # =================================================
            # CALIBRATED VALUES
            # =================================================

            calibrated_roll = (
                current_roll
                -
                roll_zero
            )


            calibrated_pitch = (
                current_pitch
                -
                pitch_zero
            )


            # =================================================
            # BROWSER DATA
            # =================================================

            data = {

                "acc": {

                    "x": acc_x,

                    "y": acc_y,

                    "z": acc_z

                },


                "gyro": {

                    "x": gyro_x,

                    "y": gyro_y,

                    "z": gyro_z

                },


                "attitude": {

                    "roll": calibrated_roll,

                    "pitch": calibrated_pitch,

                    "yaw": 0.0

                },


                "temperature":
                    temperature,


                "calibrating":
                    calibrating,


                "timestamp":
                    time.time()

            }


            socketio.emit(
                "sensor_data",
                data
            )


        except serial.SerialException as error:

            print(
                f"[SERIAL] Baglanti koptu: {error}"
            )


            try:

                serial_connection.close()

            except:

                pass


            serial_connection = None

            time.sleep(2)


        except Exception as error:

            print(
                f"[ERROR] {error}"
            )

            time.sleep(0.1)


# =========================================================
# FRONTEND
# =========================================================

@app.route("/")
def index():

    return send_from_directory(
        FRONTEND_FOLDER,
        "index.html"
    )


@app.route("/<path:path>")
def static_files(path):

    return send_from_directory(
        FRONTEND_FOLDER,
        path
    )


# =========================================================
# SERVER
# =========================================================

if __name__ == "__main__":

    serial_thread = threading.Thread(
        target=serial_reader,
        daemon=True
    )

    serial_thread.start()


    print()
    print("==============================")
    print(" DRONE TELEMETRY CENTER")
    print("==============================")
    print()

    print(
        "Server: http://localhost:5000"
    )

    print()


    socketio.run(
        app,
        host="0.0.0.0",
        port=5000,
        debug=False,
        allow_unsafe_werkzeug=True
    )