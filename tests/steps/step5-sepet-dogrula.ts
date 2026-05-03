import { Page, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';

export async function step5SepetDogrula(
  page: Page,
  cartPage: CartPage,
  productName: string,
  productPrice: string
) {
  await page.waitForLoadState('domcontentloaded', { timeout: 15000 });
  console.log('✅ Sayfa yüklendi - URL:', page.url());

  // Ürün adının ilk 20 karakteri sayfada görünüyor mu?
  const urunAdi = page.getByText(productName.substring(0, 20), { exact: false });
  await expect(urunAdi.first()).toBeVisible({ timeout: 15000 });
  console.log('✅ Ürün adı doğrulandı:', productName);

  // Fiyat sayfada görünüyor mu?
  const fiyat = page.getByText(productPrice, { exact: false });
  await expect(fiyat.first()).toBeVisible({ timeout: 15000 });
  console.log('✅ Ürün fiyatı doğrulandı:', productPrice);
}