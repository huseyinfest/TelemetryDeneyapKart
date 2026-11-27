# Deneyap Control Center

## English (EN)

### Project Overview
A lightweight telemetry visualizer for the **Deneyap IMU** module. It reads sensor data over a serial port, performs sensor‑fusion to compute roll & pitch, and streams the data to a web UI via **Flask + Socket.IO**.

### Directory Layout
```
controlCenter/
├─ serial_test.py          # Simple script to read raw IMU data (debugging)
├─ backend/
│   └─ server.py           # Flask server, serial handling, sensor fusion
├─ frontend/
│   ├─ index.html          # UI page (served by Flask)
│   ├─ app.js              # Socket.IO client, Three.js visualization
│   └─ style.css           # Basic styling
├─ requirements.txt        # Python dependencies
├─ .gitignore              # Git ignore rules
└─ README.md               # This file (English + Turkish)
```

### Prerequisites
- **Python 3.10+** (tested with 3.11)
- **pip** (comes with Python)
- A recent web browser (Chrome, Edge, Firefox, etc.)
- (Optional) The Deneyap IMU connected to a serial port (default `COM9`).

### Installation
1. **Open a PowerShell terminal** and navigate to the project root:
   ```powershell
   cd C:\Users\Tesla\Desktop\Deneyap\controlCenter
   ```
2. **Create and activate a virtual environment** (recommended):
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. **Install the required Python packages**:
   ```powershell
   pip install -r requirements.txt
   ```
   The `requirements.txt` contains:
   ```text
   flask>=2.0
   flask-socketio>=5.0
   python-socketio>=5.0
   pyserial>=3.5
   eventlet               # optional – needed for production async mode
   ```

### Running the Backend
```powershell
python backend\server.py
```
The server will try to open `COM9`. Two scenarios:

1️⃣ **You have the hardware attached** – ensure the IMU is on the specified COM port. The server will start, print the URL, and begin streaming data.

2️⃣ **You are developing without hardware** – you have two options:
   - **Change the port**: edit `backend/server.py` near the top and set `SERIAL_PORT` to a port that exists on your machine (e.g., `COM3`).
   - **Use the built‑in mock serial**: add the `MockSerial` class (see the *Project Overview* artifact) and replace the real `serial.Serial` call with `MockSerial()`. This generates realistic random sensor values, allowing the UI to work end‑to‑end.

> **Important**: The server now runs with the flag `allow_unsafe_werkzeug=True` to bypass Werkzeug's production‑deployment safeguard for local development.

### Viewing the UI
Open a browser and go to:
```
http://localhost:5000
```
You should see a dashboard showing:
- Live roll & pitch values
- Raw accelerometer, gyroscope, and temperature data
- A 3‑D drone model that updates in real time (Three.js)

### Calibration Workflow
1. Click the **Calibrate** button in the UI.
2. The backend records a short burst of sensor samples, computes the gyro bias and a zero‑reference orientation.
3. When finished, the UI receives a `calibration_status` event and displays *CALIBRATION STARTED* → *CALIBRATION COMPLETED* messages.

### Preparing the Repository for GitHub
1. **Initialize a Git repository** (if you haven’t already):
   ```powershell
   git init
   ```
2. **Add all files and commit**:
   ```powershell
   git add .
   git commit -m "Initial commit – Deneyap Control Center"
   ```
3. **Create a remote** (replace `<your-repo-url>` with the URL of your GitHub repo):
   ```powershell
   git remote add origin <your-repo-url>
   ```
4. **Push to GitHub**:
   ```powershell
   git push -u origin master
   ```
   *Tip*: create a `main` branch instead of `master` if you prefer the newer convention.

### Troubleshooting
| Symptom | Likely Cause | Fix |
|---------|--------------|-----|
| `RuntimeError: The Werkzeug web server is not designed to run in production` | Missing `allow_unsafe_werkzeug=True` flag | Already added in `server.py`. |
| `FileNotFoundError: could not open port 'COM9'` | No device on that port | Change `SERIAL_PORT` constant or enable mock serial. |
| UI shows nothing or connection lost | Server not running or CORS issue | Verify server output includes `* Running on http://127.0.0.1:5000` and that the browser console has no errors. |
| High CPU usage on Windows | Default Flask async mode uses threading; consider installing `eventlet` and running `socketio.run(..., async_mode='eventlet')`. |

---

## Türkçe (TR)

### Proje Özeti
Deneyap IMU modülü için hafif bir telemetri görselleştiricisi. Sensör verilerini seri port üzerinden okur, tamamlayıcı filtre ile roll & pitch hesaplar ve **Flask + Socket.IO** aracılığıyla web arayüzüne gönderir.

### Dizin Yapısı
```
controlCenter/
├─ serial_test.py          # IMU'dan ham veri okuyan basit script (debug)
├─ backend/
│   └─ server.py           # Flask sunucusu, seri haberleşme, sensör füzyonu
├─ frontend/
│   ├─ index.html          # Flask tarafından sunulan UI
│   ├─ app.js              # Socket.IO istemcisi, Three.js görselleştirme
│   └─ style.css           # Temel stil dosyası
├─ requirements.txt        # Python bağımlılıkları
├─ .gitignore              # Git yoksayma kuralları
└─ README.md               # Bu dosya (EN + TR)
```

### Gereksinimler
- **Python 3.10+** (3.11 ile test edildi)
- **pip** (Python ile birlikte gelir)
- Güncel bir web tarayıcısı (Chrome, Edge, Firefox vb.)
- (Opsiyonel) Deneyap IMU cihazı, `COM9` portuna bağlanmış.

### Kurulum
1. **PowerShell** açın ve proje klasörüne gidin:
   ```powershell
   cd C:\Users\Tesla\Desktop\Deneyap\controlCenter
   ```
2. **Sanal ortam oluşturup aktifleştirin** (önerilir):
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```
3. **Gerekli paketleri yükleyin**:
   ```powershell
   pip install -r requirements.txt
   ```
   `requirements.txt` içeriği:
   ```text
   flask>=2.0
   flask-socketio>=5.0
   python-socketio>=5.0
   pyserial>=3.5
   eventlet               # opsiyonel – üretim ortamı için async mode
   ```

### Backend'i Çalıştırmak
```powershell
python backend\server.py
```
Sunucu `COM9` portunu açmaya çalışır. İki olasılık:

1️⃣ **Donanımınız bağlı** – IMU'nun aynı COM portunda olduğundan emin olun. Sunucu çalışır, URL'yi yazdırır ve veriyi yayınlamaya başlar.

2️⃣ **Donanım yok** – iki seçenek:
   - **Portu değiştirin**: `backend/server.py` dosyasındaki `SERIAL_PORT` sabitini mevcut bir porta (ör. `COM3`) değiştirin.
   - **Mock serial kullanın**: `MockSerial` sınıfını (Proje Özeti içinde) dosyaya ekleyin ve gerçek `serial.Serial` çağrısını `MockSerial()` ile değiştirin. Bu, rasgele ama mantıklı sensör verileri üretir, böylece UI tam olarak çalışır.

> **Not**: `socketio.run(..., allow_unsafe_werkzeug=True)` parametresi, geliştirme sırasında Werkzeug'ın üretim hatasını devre dışı bırakır.

### UI'yi Görüntülemek
Tarayıcınızda şu adresi açın:
```
http://localhost:5000
```
Aşağıdaki öğeleri görmelisiniz:
- Canlı roll & pitch değerleri
- Ham ivmeölçer, jiroskop ve sıcaklık bilgileri
- Three.js ile gerçek zamanlı dönen bir drone modeli

### Kalibrasyon İşlemi
1. UI üzerindeki **Calibrate** (Kalibrasyon) butonuna tıklayın.
2. Sunucu kısa bir örnekleme periyodu başlatır, gyro ofseti ve sıfır referans yönelimini hesaplar.
3. İşlem bittikten sonra `calibration_status` mesajı UI'ye gönderilir ve *CALIBRATION STARTED* → *CALIBRATION COMPLETED* mesajları gösterilir.

### GitHub İçin Hazırlık
1. **Git deposu başlatın** (eğer daha önce yapılmadıysa):
   ```powershell
   git init
   ```
2. **Tüm dosyaları ekleyip commit yapın**:
   ```powershell
   git add .
   git commit -m "Initial commit – Deneyap Control Center"
   ```
3. **Uzak (remote) ekleyin** (`<your-repo-url>` yerine GitHub repo linkinizi koyun):
   ```powershell
   git remote add origin <your-repo-url>
   ```
4. **GitHub'a gönderin**:
   ```powershell
   git push -u origin master
   ```
   *İpucu*: Daha modern bir akış için `master` yerine `main` dalı oluşturabilirsiniz.

### Sorun Giderme
| Semptom | Olası Sebep | Çözüm |
|---------|-------------|------|
| `RuntimeError: The Werkzeug web server is not designed to run in production` | `allow_unsafe_werkzeug` eksikliği | `server.py` dosyasında zaten eklenmiştir. |
| `FileNotFoundError: could not open port 'COM9'` | Belirtilen portta cihaz yok | `SERIAL_PORT` sabitini değiştirin veya mock serial'i etkinleştirin. |
| UI hiç veri göstermiyor | Sunucu çalışmıyor, CORS sorunu | Sunucu çıktısında `* Running on http://127.0.0.1:5000` satırını kontrol edin, tarayıcı konsolunda hata arayın. |
| Windows'ta CPU yüksek | Flask varsayılan thread async; `eventlet` kurup `socketio.run(..., async_mode='eventlet')` kullanılabilir. |

---

### License
MIT – Feel free to adapt, extend, and share.

---

**Enjoy building with Deneyap!**
