import { test } from '@playwright/test';
import { step1AnaSayfaAc } from './steps/step1-anasayfa';
import { step2UrunDetayAc } from './steps/step2-urun-detay';
import { step3SepeteEkle } from './steps/step3-sepete-ekle';
import { step4LoginOlmadanDevamEt } from './steps/step4-login-olmadan';
import { step5SepetDogrula } from './steps/step5-sepet-dogrula';

test.describe('Hepsiburada - Sepete Ekleme Akışı', () => {

  test('Ana sayfadan ürün seç, sepete ekle, login olmadan sepeti doğrula', async ({ page }) => {

    // Step 1: Ana sayfa aç
    const homePage = await step1AnaSayfaAc(page);

    // Step 2: İlk ürün detayına git (yeni sekme)
    const { productPage, newPage, productName, productPrice } = await step2UrunDetayAc(page, homePage);

    // Step 3: Sepete ekle → Sepete git → Alışverişi tamamla
    await step3SepeteEkle(productPage, newPage);

    // Step 4: Üye olmadan devam et → Email gir
    const cartPage = await step4LoginOlmadanDevamEt(newPage);

    // Step 5: Ürün adı ve fiyatı doğrula
    await step5SepetDogrula(newPage, cartPage, productName, productPrice);

  });

});