# patua-mobile

Aplicativo móvel do Patuá (React Native + Expo + Expo Router + TypeScript).

## Execução local

```bash
npm install
npx expo start
```

## Bibliotecas nativas e Google ML Kit

Este projeto inclui `expo-dev-client` porque recursos nativos exigidos pelo MVP (Google ML Kit para OCR e código de barras de microchip ISO 11784/11785, além de Google Sign-In nativo) não rodam no Expo Go.

Quando iniciar a integração do scanner nativo:

1. Adicione a lib nativa de ML Kit desejada (ex.: text recognition / barcode scanning) compatível com a versão do Expo SDK.
2. Gere o Development Build via `npx expo prebuild` + `npm run android`/`npm run ios` (ou EAS Build).
3. Use `src/services/microchip.ts` para normalizar e validar o código de 15 dígitos antes de enviar ao backend.
