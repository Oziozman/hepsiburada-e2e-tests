import { Page } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';

export async function step2UrunDetayAc(
  page: Page,
  homePage: HomePage
): Promise<{ productPage: ProductPage; newPage: Page; productName: string; productPrice: string }> {
  
  const newPage = await homePage.clickFirstProduct();
  
  const productPage = new ProductPage(newPage);
  const productName = await productPage.getProductName();
  const productPrice = await productPage.getProductPrice();

  console.log('✅ Ürün Adı:', productName);
  console.log('✅ Ürün Fiyatı:', productPrice);

  return { productPage, newPage, productName, productPrice };
}