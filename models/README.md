# Çevrimdışı konuşma modeli

`vosk-model-small-en-us-0.15.tar.gz` (~40 MB, Apache-2.0, kaynak: alphacephei.com/vosk/models) depoda hazır durur;
kullanıcı hiçbir şey kurmaz. Uygulama ilk mikrofon kullanımında dosyayı indirip IndexedDB'ye yazar, sonrasında internet gerekmez.

Dosya bulunamazsa (ör. tek dosya sürümü) arayüz yedek olarak "Modeli Kur" düğmesiyle dosya seçtirir.
Model değişirse `learnish-mic.js` içindeki `modelKey` değerini de değiştirin.
