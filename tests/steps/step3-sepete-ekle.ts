import { Page } from '@playwright/test';
import { ProductPage } from '../../pages/ProductPage';

export async function step3SepeteEkle(productPage: ProductPage, page: Page) {
  // Cookie popup varsa kapat
  try {
    const kabulEt = page.getByText('Kabul Et', { exact: true });
    await kabulEt.waitFor({ state: 'visible', timeout: 3000 });
    await kabulEt.click();
  } catch { }

  // Sepete ekle
  await productPage.addToCart();
  console.log('✅ Sepete Ekle butonuna tıklandı');

  // Popup içindeki "Sepete git" butonunu dene
  try {
    const sepeteGit = page.getByRole('button', { name: 'Sepete git' });
    await sepeteGit.waitFor({ state: 'visible', timeout: 5000 });
    await sepeteGit.click();
    console.log('✅ Sepete git butonuna tıklandı');

    // Alışverişi tamamla
    const alisverisiTamamla = page.getByRole('button', { name: 'Alışverişi tamamla' });
    await alisverisiTamamla.waitFor({ state: 'visible', timeout: 10000 });
    await alisverisiTamamla.click();
    console.log('✅ Alışverişi tamamla butonuna tıklandı');

  } catch {
    // Popup çıkmadıysa direkt checkout'a git
    await page.goto('https://checkout.hepsiburada.com');
    console.log('✅ Checkout sayfasına direkt gidildi');

    // Alışverişi tamamla
    try {
      const alisverisiTamamla = page.getByRole('button', { name: 'Alışverişi tamamla' });
      await alisverisiTamamla.waitFor({ state: 'visible', timeout: 10000 });
      await alisverisiTamamla.click();
      console.log('✅ Alışverişi tamamla butonuna tıklandı');
    } catch { }
  }
}