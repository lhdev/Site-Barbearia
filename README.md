# Velvet Barber

Landing page responsiva para uma barbearia premium, com apresentação de serviços, planos, depoimentos e formulário de agendamento integrado a uma API Node.js e a um banco de dados MySQL.

## Funcionalidades

- Página institucional responsiva para desktop e dispositivos móveis
- Catálogo de serviços carregado pela API
- Formulário para solicitar agendamentos
- Validação dos campos obrigatórios
- Prevenção de reserva duplicada para a mesma data e horário
- Endpoint de verificação da saúde da aplicação e da conexão com o banco
- Servir o frontend estático pelo próprio backend

## Tecnologias

- HTML5, CSS3 e JavaScript
- Node.js
- Express
- MySQL
- mysql2

## Pré-requisitos

- Node.js 18 ou superior
- npm
- MySQL 8 ou superior

## Como executar

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/barberia.git
cd barberia
```

### 2. Instale as dependências

```bash
cd backend
npm install
```

### 3. Configure o banco de dados

Execute o script [backend/schema.sql](backend/schema.sql) no MySQL:

```bash
mysql -u root -p < backend/schema.sql
```

Por padrão, a aplicação se conecta ao banco `barberia` usando o usuário `root`, sem senha, em `localhost:3306`.

Para utilizar outra configuração, defina as variáveis de ambiente:

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `PORT` | `3000` | Porta do servidor HTTP |
| `DB_HOST` | `localhost` | Host do MySQL |
| `DB_PORT` | `3306` | Porta do MySQL |
| `DB_USER` | `root` | Usuário do banco |
| `DB_PASSWORD` | vazio | Senha do banco |
| `DB_NAME` | `barberia` | Nome do banco |

### 4. Inicie a aplicação

No diretório `backend`:

```bash
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

Para desenvolvimento, com reinicialização automática do servidor:

```bash
npm run dev
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor em modo normal |
| `npm run dev` | Inicia o servidor com `node --watch` |
| `npm test` | Verifica a sintaxe do servidor |

## API

### `GET /api/health`

Verifica se a aplicação está funcionando e se o banco de dados está conectado.

### `GET /api/servicos`

Retorna a lista de serviços disponíveis, com nome, identificador e preço.

### `POST /api/agendamentos`

Cria uma solicitação de agendamento.

Exemplo de corpo da requisição:

```json
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "telefone": "(11) 99999-9999",
  "servico": "corte",
  "data": "2026-08-30",
  "horario": "14:00"
}
```

## Estrutura do projeto

```text
backend/
├── package.json
├── schema.sql
└── server.js

frontend/
├── index.html
├── assets/
└── src/
    ├── css/
    └── js/
        ├── components/
        ├── services/
        └── utils/
```

O frontend deve ser acessado pelo servidor Express em `http://localhost:3000`, pois o formulário utiliza os endpoints da API.

## Licença

Este projeto está disponível sob a licença ISC.
