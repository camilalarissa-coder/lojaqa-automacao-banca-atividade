
import { Page, Locator } from '@playwright/test';

export class WikipediaPage {
  readonly page: Page;
  readonly campoPesquisa: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campoPesquisa = page.getByRole('searchbox').first();
  }

  async acessar() {
    await this.page.goto(
      'https://pt.wikipedia.org/wiki/P%C3%A1gina_principal'
    );
  }

  async pesquisar(termo: string) {
    await this.campoPesquisa.fill(termo);
    await this.campoPesquisa.press('Enter');
  }

  async acessarArtigo(titulo: string) {
    await this.page.getByRole('link', {
      name: titulo,
      exact: true
    }).first().click();
  }
}
