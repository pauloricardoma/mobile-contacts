# Escolas Publicas - App de Gestao

Aplicativo mobile multiplataforma (Android/iOS) para cadastro e controle de escolas publicas e suas turmas, desenvolvido com React Native (Expo SDK 54).

---

## Como rodar o projeto

### Pre-requisitos

- Node.js >= 22
- npm
- Expo CLI (`npx expo`)
- Android Studio (para emulador Android) ou dispositivo fisico
- Xcode (para iOS, apenas macOS)

### Instalacao

```bash
# Clonar o repositorio
git clone <repo-url>
cd mobile

# Instalar dependencias
npm install

# Iniciar o servidor de desenvolvimento
npx expo start

# Rodar no Android
npx expo run:android

# Rodar no iOS
npx expo run:ios
```

### Mock de back-end

O projeto utiliza **MirageJS** para simular a API REST. O mock e inicializado automaticamente ao iniciar o app — nao ha configuracao adicional necessaria.

Endpoints simulados:

| Metodo | Endpoint | Descricao |
|---|---|---|
| GET | `/api/schools` | Lista todas as escolas (com turmas) |
| GET | `/api/schools/:id` | Detalhe de uma escola |
| POST | `/api/schools` | Cria nova escola |
| PATCH | `/api/schools/:id` | Atualiza escola |
| DELETE | `/api/schools/:id` | Exclui escola (e turmas associadas) |
| GET | `/api/schools/:schoolId/classes` | Lista turmas da escola |
| POST | `/api/schools/:schoolId/classes` | Cria nova turma |
| PATCH | `/api/classes/:id` | Atualiza turma |
| DELETE | `/api/classes/:id` | Exclui turma |

### Scripts disponiveis

| Comando | Descricao |
|---|---|
| `npx expo start` | Inicia o servidor de desenvolvimento |
| `npx expo run:android` | Build e execucao no Android |
| `npx expo run:ios` | Build e execucao no iOS |
| `npm run lint` | Executa o ESLint |
| `npm test` | Executa os testes unitarios e de componentes |
| `npm run test:watch` | Executa os testes em modo watch |

---

## Versoes utilizadas

| Tecnologia | Versao |
|---|---|
| Node.js | 22.22.2 |
| Expo SDK | 54 |
| React | 19.1.0 |
| React Native | 0.81.5 |
| TypeScript | 5.9 |

---

## Stack escolhida

| Categoria | Tecnologia |
|---|---|
| Framework | React Native 0.81.5 + Expo SDK 54 |
| Linguagem | TypeScript 5.9 |
| Roteamento | expo-router v6 (file-based routing) |
| UI | Gluestack UI v3 + NativeWind (Tailwind CSS) |
| Estado assincrono | TanStack React Query v5 |
| Estado global | React Context (Language, QueryClient, Toast) |
| Formularios | react-hook-form + yup |
| Banco de dados local | expo-sqlite (SQLite) |
| Mock de API | MirageJS |
| Animacoes | react-native-reanimated + @legendapp/motion |
| Internacionalizacao | i18next + react-i18next |
| Armazenamento seguro | expo-secure-store |
| Datas | dayjs |
| Testes | Jest + React Native Testing Library |

---

## Arquitetura

### Repository -> Service -> Hook -> Screen (MVVM)

O projeto segue camadas bem definidas com injecao de dependencia:

```
+----------------------------------+
|       Screen (View)              |  UI e interacao do usuario
+----------------------------------+
|       useScreen (ViewModel)      |  Logica de tela, formularios, filtros
+----------------------------------+
|   Custom Hooks (React Query)     |  Cache, mutations, queries
+----------------------------------+
|       Service                    |  Regras de negocio
+----------------------------------+
|       Repository                 |  Queries SQL diretas
+----------------------------------+
|       SQLite (expo-sqlite)       |  Persistencia local
+----------------------------------+
|       MirageJS (Mock API)        |  Simulacao de back-end REST
+----------------------------------+
```

- **Types** (`src/types/`) — Modelos de dados e DTOs
- **Repository** (`src/repository/`) — Queries SQLite puras, recebe a instancia do banco no construtor
- **Service** (`src/service/`) — Logica de negocio, recebe repositories via injecao de dependencia
- **Hooks** (`src/hooks/`) — Wrappers de TanStack React Query com invalidacao otimista de cache
- **Screens** (`src/screen/`) — Componentes de tela com `useScreen.ts` co-localizado (ViewModel)

### Estrutura de pastas

```
src/
├── app/                    # Rotas (expo-router file-based)
│   └── (schools)/          # Listagem e detalhe de escola
├── components/             # Componentes reutilizaveis (LanguageSwitcher, DateModal)
│   └── ui/                 # Componentes base (Gluestack UI)
├── config/                 # DI container
├── constants/              # Query keys, storage keys
├── context/                # Language, QueryClient, Toast providers
├── data/                   # Singleton do banco SQLite
├── hooks/                  # Hooks customizados (data layer)
├── i18n/                   # Traducoes (pt/en)
├── mocks/                  # MirageJS server + seeds
├── repository/             # Camada de acesso a dados (SQLite)
├── screen/                 # Telas com ViewModels e componentes locais
│   ├── schools/            # Lista de escolas + formulario
│   └── schoolsDetails/     # Turmas da escola + formulario
├── service/                # Camada de logica de negocio + sync
├── types/                  # Interfaces TypeScript
└── utils/                  # Utilitarios (datas)
```

---

## Funcionalidades

### Modulo de Escolas
- Listagem de escolas (nome, endereco, numero de turmas)
- Cadastro de nova escola (nome e endereco obrigatorios, com validacao)
- Edicao e exclusao de escola
- Busca/filtro por nome

### Modulo de Turmas
- Listagem de turmas vinculadas a escola selecionada
- Cadastro de nova turma (nome, turno, ano letivo)
- Edicao e exclusao de turma
- Busca/filtro por nome

### Diferenciais implementados
- Busca e filtro em ambas as telas
- Armazenamento offline com SQLite + servico de sincronizacao
- Internacionalizacao completa (PT/EN) com troca dinamica
- Componentizacao com hooks personalizados por camada
- Design Patterns: Repository, Service, Dependency Injection, MVVM
- Organizacao modular por dominio
- ESLint configurado
- Testes unitarios e de componentes (Jest + Testing Library)

---

## Testes

O projeto utiliza **Jest** com dois projetos configurados:

- **unit** (`ts-jest`, Node) — Testes de logica pura (`.test.ts`)
- **components** (`jest-expo`, jsdom) — Testes de componentes React (`.test.tsx`)

```bash
npm test              # Roda todos os testes
npm run test:watch    # Modo watch
```

---

## Banco de dados (SQLite)

### Schema

**schools**
```sql
id TEXT PRIMARY KEY, name TEXT NOT NULL, address TEXT NOT NULL,
synced INTEGER DEFAULT 0, created_at DATETIME, updated_at DATETIME
```

**classes**
```sql
id TEXT PRIMARY KEY, school_id TEXT NOT NULL (FK -> schools),
name TEXT NOT NULL, shift TEXT NOT NULL, school_year INTEGER NOT NULL,
synced INTEGER DEFAULT 0, created_at DATETIME, updated_at DATETIME
```

---

## O que melhoraria com mais tempo

- **CI/CD** — GitHub Actions com lint, testes e build automatico OU expo eas
- **Testes E2E** — Detox ou Maestro para fluxos criticos
- **Mais cobertura de testes** — Ampliar testes para repositories, services e hooks

## Screenshots

<img width="1080" height="2400" alt="Screenshot_1776337242" src="https://github.com/user-attachments/assets/6253505f-d4fa-48c6-9f02-e5ac68abed1b" />
<img width="1080" height="2400" alt="Screenshot_1776337263" src="https://github.com/user-attachments/assets/156900e9-1bf8-463c-896c-73a42f6b93c7" />
