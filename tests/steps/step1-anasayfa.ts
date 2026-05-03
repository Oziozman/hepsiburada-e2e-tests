import { Page } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

export async function step1AnaSayfaAc(page: Page): Promise<HomePage> {
  const homePage = new HomePage(page);
  await homePage.goto();
  return homePage;
}