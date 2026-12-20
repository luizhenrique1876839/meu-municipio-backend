# Meu Município - Backend

API REST em Node.js e Express para receber e consultar registros de localização associados a municípios do IBGE. Os dados são persistidos em um arquivo JSON no próprio servidor, sem necessidade de instalar banco de dados ou ferramentas de compilação.

## Requisitos
- Node.js.

## Instalação e execução
1. Baixe ou clone este repositório.
2. Abra o terminal dentro da pasta do projeto.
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
O arquivo `data/localizacoes.json` é criado automaticamente na primeira execução. Os registros continuam salvos nesse arquivo mesmo depois que o servidor é encerrado e iniciado novamente.

## Integração com o aplicativo
No aplicativo, configure o IPv4 do computador em `src/services/api.js`. O celular e o computador precisam estar na mesma rede Wi-Fi. Não use `localhost` no celular: nesse contexto, localhost aponta para o próprio aparelho.
