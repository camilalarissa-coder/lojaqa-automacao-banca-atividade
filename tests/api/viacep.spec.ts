
import { test, expect } from '@playwright/test';

test.describe('ViaCEP - Testes de API', () => {
    const cepAponti = '50030210';
    const cepErrado = '99999999';

  test('CT-API-EXT-01 - Consultar CEP válido da Rua da Guia', async ({ request }) => {
    const response = await request.get(
      `https://viacep.com.br/ws/${cepAponti}/json/`
    );

    const headers = response.headers();
    const body = await response.json();

    console.log('\n--- CONSULTA DE CEP VÁLIDO ---');
    console.log('Status Code:', response.status());
    console.log('Content-Type:', headers['content-type']);
    console.log('Response JSON:', JSON.stringify(body, null, 2));

    // Validar status code
    expect(response.status()).toBe(200);

    // Validar header
    expect(headers['content-type']).toContain('application/json');

    // Validar dados do endereço
    expect(body).toMatchObject({
      cep: '50030-210',
      logradouro: 'Rua da Guia',
      bairro: 'Recife',
      localidade: 'Recife',
      uf: 'PE'
    });
  });

  test('CT-API-EXT-02 - Consultar CEP inexistente', async ({ request }) => {
    const response = await request.get(
      `https://viacep.com.br/ws/${cepErrado}/json/`
    );

    const headers = response.headers();
    const body = await response.json();

    console.log('\n--- CONSULTA DE CEP INEXISTENTE ---');
    console.log('Status Code:', response.status());
    console.log('Content-Type:', headers['content-type']);
    console.log('Response JSON:', JSON.stringify(body, null, 2));

    expect(response.status()).toBe(200);
    expect(headers['content-type']).toContain('application/json');
    expect(body).toHaveProperty('erro', 'true');
  });

});
