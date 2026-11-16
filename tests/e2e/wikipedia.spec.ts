
import { test, expect } from '@playwright/test';
import { WikipediaPage } from '../../pages/WikipediaPage';

test.describe('Wikipedia - Testes E2E', () => {

  test('CT-EXT-01 - Pesquisar e acessar um artigo', async ({ page }) => {

    const wikipedia = new WikipediaPage(page);

    // Acessar a página inicial
    await wikipedia.acessar();

    // Pesquisar o artigo
    await wikipedia.pesquisar('Teste de software');

    // Acessar o artigo encontrado
    await wikipedia.acessarArtigo('Teste de software');

    // Validar o título da pesquisa
    await expect(
      page.getByRole('heading', {
        name: 'Teste de software',
        exact: true
      })
    ).toBeVisible();

    // Validar a presença do conteúdo principal
    await expect(
      page.locator('#mw-content-text')
    ).toBeVisible();

  });

});
