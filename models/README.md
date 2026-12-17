# Çevrimdışı konuşma modeli

Mikrofon (Speaking Koçu ve Quiz Speaking) Vosk ile tarayıcıda çalışır. Model dosyası depoda yoktur (~40 MB).

1. https://alphacephei.com/vosk/models adresinden **vosk-model-small-en-us-0.15** (zip) indirin.
2. Zip'i açın ve `tar -czf vosk-model-small-en-us-0.15.tar.gz vosk-model-small-en-us-0.15` ile paketleyin.
3. Dosyayı bu klasöre koyun (`models/vosk-model-small-en-us-0.15.tar.gz`); uygulama ilk kullanımda kendiliğinden kurar.
   Koymazsanız uygulama "Modeli Kur" düğmesiyle dosyayı bir kez seçtirir.

Kurulumdan sonra model IndexedDB'de kalır; internet gerekmez.
