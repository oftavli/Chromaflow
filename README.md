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

### 🚀 GitHub Pages ve Kişisel Domain Entegrasyonu

Bu aracı GitHub'da barındırıp kişisel alan adınıza bağlamak son derece kolaydır. Aşağıdaki iki yöntemden birini tercih edebilirsiniz:

#### Yöntem 1: GitHub Pages ile Doğrudan Subdomain Kullanımı (Önerilen)
Uygulamayı doğrudan `hplc.oftavli.com` (veya kendi alan adınızla `hplc.alanadiniz.com`) gibi bir adreste çalıştırmak için:

1. **GitHub Deposu Oluşturun**:
   - GitHub hesabınızda **`Chromaflow`** adında yeni bir genel (public) depo oluşturun.
   - Bu dizindeki `index.html`, `style.css`, `app.js` ve `README.md` dosyalarını depoya yükleyin (push).
2. **GitHub Pages'i Aktif Edin**:
   - Depo sayfasında **Settings (Ayarlar) > Pages** sekmesine gidin.
   - **Build and deployment** kısmından `Deploy from a branch` seçip branch'i `main` yapın, klasörü `/ (root)` seçip **Save** butonuna tıklayın.
3. **Kişisel Domain Yönlendirmesi (DNS CNAME Kaydı)**:
   - Alan adı sağlayıcınızın (GoDaddy, Namecheap vb.) DNS yönetim paneline gidin.
   - Yeni bir **CNAME** kaydı ekleyin:
     - **Host/Name**: `hplc` (veya istediğiniz alt alan adı)
     - **Value/Target**: **`oftavli.github.io`**
     - **TTL**: Otomatik veya 3600.
4. **GitHub'da Özel Alan Adını Tanımlama**:
   - GitHub Pages ayarlarındaki **Custom domain** kutusuna kendi alan adınızı (Örn: `hplc.oftavli.com`) yazıp kaydedin.
   - **Enforce HTTPS** seçeneğini işaretleyin. Artık aracınız tamamen size ait özel adreste yayındadır!

#### Yöntem 2: iframe ile Mevcut Kişisel Sitenizin İçine Gömme
Eğer halihazırda kurulu bir kişisel web siteniz (WordPress, portföy sitesi vb.) varsa, aracı sitenizin herhangi bir sayfasına gömmek için:

1. Deponuzu yukarıdaki 1. ve 2. adımları izleyerek normal **`oftavli.github.io/Chromaflow/`** adresinde yayınlayın.
2. Kişisel web sitenizin kod editörüne giderek aracın görünmesini istediğiniz yere şu premium `iframe` kodunu yerleştirin:

```html
<iframe src="https://oftavli.github.io/Chromaflow/" 
        style="width: 100%; height: 850px; border: none; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.15);" 
        allowfullscreen>
</iframe>
```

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

### 🚀 Hosting on GitHub Pages & Custom Domains

#### Option 1: Dedicated Subdomain (CNAME)
To host the tool directly under `hplc.yourdomain.com` (or `hplc.oftavli.com` as an example):

1. **Create Repository**:
   - Create a public repo named **`Chromaflow`** on GitHub.
   - Upload `index.html`, `style.css`, `app.js`, and `README.md`.
2. **Enable GitHub Pages**:
   - Go to **Settings > Pages** in your repository.
   - Set deployment source to `Deploy from a branch`, choose **`main`** branch and `/ (root)` folder. Save it.
3. **Configure DNS CNAME Record**:
   - Go to your Domain Registrar's DNS panel.
   - Add a new **CNAME** record:
     - **Host/Name**: `hplc`
     - **Value/Target**: **`oftavli.github.io`**
4. **Link in GitHub**:
   - Under GitHub Pages Settings, enter your custom subdomain (e.g., `hplc.oftavli.com`) in **Custom domain** and save.
   - Toggle **Enforce HTTPS**.

#### Option 2: Embed via iframe
To integrate this tool directly into your existing personal website or blog:

```html
<iframe src="https://oftavli.github.io/Chromaflow/" 
        style="width: 100%; height: 850px; border: none; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.15);" 
        allowfullscreen>
</iframe>
```
