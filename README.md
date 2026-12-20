# Meu Município - Backend

API REST em Node.js e Express para receber e consultar registros de localização associados a municípios do IBGE. Os dados são persistidos localmente em SQLite.

## Requisitos
- Node.js LTS.

## Instalação e execução
1. Clone este repositório.
2. Entre na pasta do projeto pelo terminal.
3. Execute `npm install`.
4. Execute `npm start` para iniciar o servidor.
5. O servidor ficará disponível na porta 3000.

Para desenvolvimento, use `npm run dev`.

## Rotas
### GET /health
Verifica se a API está funcionando.

### POST /localizacoes
Salva uma localização. Exemplo de corpo JSON:
```json
{
  "latitude": -8.05,
  "longitude": -34.9,
  "municipio": "Recife",
  "estado": "PE",
  "codigo_ibge": "2611606",
  "endereco": "Boa Viagem, Recife, PE"
}
```

### GET /localizacoes
Retorna todos os registros salvos, do mais recente para o mais antigo.

## Persistência
O banco SQLite é criado automaticamente em `data/municipios.db` na primeira execução. A pasta e o arquivo são gerados pelo servidor.

## Integração com o aplicativo
No aplicativo, configure o IPv4 do computador em `src/services/api.js`. O celular e o computador precisam estar na mesma rede Wi-Fi. Não use `localhost` no celular: nesse contexto, localhost aponta para o próprio aparelho.
