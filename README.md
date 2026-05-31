# Chromaflow 💧

**HPLC Mobil Faz Tüketim Hesaplayıcı ve Laboratuvar Yönetim Asistanı**  
*HPLC Mobile Phase Consumption Calculator & Laboratory Management Assistant*

**Geliştirici / Developer**: oftavli

---

## 🇹🇷 Türkçe Tanıtım & Kurulum Kılavuzu

Chromaflow, HPLC (Yüksek Performanslı Sıvı Kromatografisi) analizlerinizde mobil faz tüketimini tam doğrulukla hesaplayan, hazırlama protokolleri (tarifleri) çıkaran ve analiz planlamanızı kolaylaştıran premium, modern ve interaktif bir web aracıdır.

### 🌟 Öne Çıkan Özellikler
- **Hassas Entegrasyon Motoru**: Gradyan kromatografi programlarında, zaman dilimleri arasındaki doğrusal değişimleri parçalı entegre ederek her kanaldan (A, B, C, D) enjeksiyon başına harcanacak tam hacmi (mL) hesaplar.
- **Etkileşimli Sıvı Şişeleri (3D Wave Animation)**: Mobil faz şişelerinizin doluluk oranlarını, kalan hacimleri ve tükenecek miktarları dalgalanan sıvı efektleriyle anlık olarak görselleştirir. Cihazın analiz sırasında kuruma riski bulunuyorsa anında görsel uyarı verir.
- **Dinamik SVG Gradyan Profil Grafiği**: Zaman tablosuna girdiğiniz veriler doğrultusunda gradyan eğrisini gerçek zamanlı çizer.
- **Kimyasal Hazırlama Protokolü (Recipe Maker)**: Sıvı katkı maddeleri (% v/v) ve katı tampon tuzları (mM) için mililitre, mikrolitre (µL) veya gram bazında tam tartım ve hazırlama adımlarını otomatik üretir.
- **Çift Dil Desteği (TR/EN)**: Türkçe ve İngilizce dilleri arasında tek tıkla geçiş yapabilir.
- **Yerel Hafıza**: Sayfayı kapatsanız veya yenileseniz bile girdiğiniz enjeksiyon ve kanal ayarları tarayıcınızda saklanır.
- **Laboratuvar Raporu & PDF Çıktısı**: Tüm verileri şık, temiz ve yazdırılabilir imza alanlı bir laboratuvar raporuna dönüştürür.

---

### 📐 Matematiksel Hesaplama Modeli

Gradyan analizlerinde tüketilen mobil faz hacmi, akış hızı ($F$) ile zamana bağlı mobil faz yüzdesinin integraline eşittir:

$$V_{inj}(C) = F \times \sum_{i=0}^{n-1} (T_{i+1} - T_i) \times \frac{P_i(C) + P_{i+1}(C)}{200}$$

*Burada:*
- $F$: Akış hızı (mL/dak)
- $T$: Zaman noktaları (dakika)
- $P_i(C)$: $i$. zaman adımındaki ilgili kanalın yüzdesi.

---

### 🚀 Nasıl Çalıştırılır?

Chromaflow tamamen istemci tarafında (client-side) çalışan, sunucusuz bir uygulamadır. Çalıştırmak için herhangi bir kurulum veya bağımlılık gerekmez:

1. Bu depoyu bilgisayarınıza indirin veya klonlayın:
   ```bash
   git clone https://github.com/oftavli/Chromaflow.git
   ```
2. Klasör içerisindeki **`index.html`** dosyasına çift tıklayarak tarayıcınızda anında kullanmaya başlayın!

---

## 🇺🇸 English Intro & Setup Guide

Chromaflow is a premium, responsive, and interactive web tool designed to calculate mobile phase consumption, generate chemical preparation protocols, and plan injection sequences for HPLC runs with high precision.

### 🌟 Key Features
- **Precise Integration Engine**: Calculates exact gradient consumption per injection using piecewise linear integration over gradient segments.
- **3D Wave Animating Bottles**: Visually tracks reservoir levels and alerts you if any bottle is at risk of running dry during the sequence.
- **Dynamic SVG Gradient Plot**: Draws the exact gradient program curve in real-time as you edit the time table.
- **Lab Preparation Recipe Builder**: Instantly generates step-by-step chemistry preparation guides for aqueous buffers (mM) and liquid modifiers (% v/v) with pipette translations (mL to µL).
- **LocalStorage State**: Retains your injection parameters and methods even after browser refreshes.
- **Bilingual Interface**: Seamless TR/EN toggle.
- **Professional PDF Export**: Produces high-quality printable laboratory reports with signature lines.

---

### 🚀 How to Run

Chromaflow is a serverless, client-side application. No package installations or complex environment setups are required:

1. Clone or download the repository to your local machine:
   ```bash
   git clone https://github.com/oftavli/Chromaflow.git
   ```
2. Double-click the **`index.html`** file inside the folder to open and use the application instantly in any web browser!
