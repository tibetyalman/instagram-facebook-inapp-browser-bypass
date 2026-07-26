# Instagram & Facebook In-App Browser Bypass

Tek ekrandaki **Ücretsiz Başla** düğmesi:

- iOS Instagram'da `instagram://extbrowser` ile harici tarayıcıyı ister.
- Android Instagram'da `ACTION_VIEW` içeren bir `intent:` URL'si kullanır.
- iOS Facebook'ta `x-safari-https` ile Safari'yi açmayı dener.
- Android Facebook'ta Chrome'u hedefleyen bir `ACTION_VIEW` intent'i kullanır.
- Normal tarayıcıda doğrudan `https://www.forbes.com/billionaires/` adresine gider.

## Yerel kullanım

```bash
npm install
npm run dev -- --hostname 0.0.0.0 --port 3016
```

## Kontroller

```bash
npm test
npm run build
```
