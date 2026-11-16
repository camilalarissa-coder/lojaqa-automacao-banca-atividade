
import { test, expect } from '@playwright/test';

test.describe('Wikipedia - Testes E2E', () => {

  test('CT-EXT-01 - Pesquisar e acessar um artigo', async ({ page }) => {

    // Acessar a página inicial
    await page.goto('https://pt.wikipedia.org/wiki/P%C3%A1gina_principal');

    // Localizar o campo de pesquisa
    const campoPesquisa = page.getByRole('searchbox').first();

    // Pesquisar o artigo
    await campoPesquisa.fill('Teste de software');
    await campoPesquisa.press('Enter');

    // Selecionar o resultado da pesquisa
    await page.getByRole('link', {
      name: 'Teste de software',
      exact: true
    }).first().click();

    // Validar o título do artigo
    await expect(
      page.getByRole('heading', {
        name: 'Teste de software',
        exact: true
      })
    ).toBeVisible();

    // Validar a presença do conteúdo principal
    await expect(
      page.getByRole('heading', {
        name: 'Visão geral',
        exact: true
      })
    ).toBeVisible();

  });

});
