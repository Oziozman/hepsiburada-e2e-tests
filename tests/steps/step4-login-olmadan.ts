import { Page } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';

export async function step4LoginOlmadanDevamEt(page: Page): Promise<CartPage> {
  // Üye olmadan devam et
  const uyeOlmadan = page.getByText('Üye olmadan devam et');
  await uyeOlmadan.waitFor({ state: 'visible', timeout: 10000 });
  await uyeOlmadan.click();
  console.log('✅ Üye olmadan devam et seçildi');

  // Email gir
  const emailInput = page.getByRole('textbox', { name: 'E-posta adresiniz' });
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  await emailInput.fill('oguzhanbilgic9993@windowslive.com');
  console.log('✅ Email girildi');

  // Devam et
  const devamEt = page.getByRole('button', { name: 'Devam et' });
  await devamEt.waitFor({ state: 'visible', timeout: 10000 });
  await devamEt.click();
  console.log('✅ Devam et butonuna tıklandı');

  return new CartPage(page);
}