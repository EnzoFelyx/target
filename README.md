# Target

Aplicativo mobile para criação e acompanhamento de metas financeiras, desenvolvido a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).

## Sobre o Projeto

O Target é uma aplicação mobile que permite aos usuários criarem metas financeiras e acompanharem o progresso através do registro de transações de entrada e saída. Com ele, você pode:

- Criar metas financeiras com nome e valor alvo
- Registrar transações de entrada (depósitos) e saída (retiradas)
- Visualizar o resumo consolidado (total, entradas e saídas)
- Acompanhar o progresso de cada meta em percentual
- Editar e remover metas existentes
- Consultar histórico de transações por meta
- Persistência local dos dados via SQLite

## Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| React Native | 0.81.5 | Framework para desenvolvimento mobile |
| TypeScript | 5.9.2 | Superset JavaScript com tipagem estática |
| Expo | ~54.0.33 | Plataforma para desenvolvimento React Native |
| Expo Router | ~6.0.23 | Roteamento baseado em arquivos |
| React | 19.1.0 | Biblioteca para construção de interfaces |

## Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (para emulador Android) ou [Xcode](https://developer.apple.com/xcode/) (para emulador iOS - apenas macOS)
- Dispositivo físico com [Expo Go](https://expo.dev/client) instalado (opcional)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta do projeto
cd target

# Instale as dependências
npm install
```

## Executando o Projeto

```bash
# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS (apenas macOS)
npm run ios

# Executar na Web
npm run web
```

## Estrutura do Projeto

```
target/
├── src/
│   ├── app/                    # Rotas (Expo Router)
│   │   ├── _layout.tsx         # Layout raiz e inicialização do DB
│   │   ├── index.tsx           # Tela inicial (lista de metas e resumo)
│   │   ├── target.tsx          # Tela de criação/edição de metas
│   │   ├── in-progress/
│   │   │   └── [id].tsx        # Detalhes e transações da meta
│   │   └── transaction/
│   │       └── [id].tsx        # Criação de nova transação
│   ├── components/             # Componentes reutilizáveis
│   │   ├── Button/
│   │   ├── CurrencyInput/
│   │   ├── HomeHeader/
│   │   ├── Input/
│   │   ├── List/
│   │   ├── Loading/
│   │   ├── PageHeader/
│   │   ├── Progress/
│   │   ├── Separator/
│   │   ├── Summary/
│   │   ├── Target/
│   │   ├── Transaction/
│   │   └── TransactionType/
│   ├── database/               # Camada de acesso ao SQLite
│   │   ├── migrate.ts          # Criação das tabelas
│   │   ├── useTargetDatabase.ts
│   │   └── useTransactions.ts
│   ├── theme/                  # Cores e fontes
│   └── utils/                  # Funções utilitárias
│       ├── numberToCurrency.ts
│       └── TransactionTypes.ts
├── assets/                     # Imagens e ícones
├── android/                    # Projeto nativo Android
└── ios/                        # Projeto nativo iOS
```

## Bibliotecas Utilizadas

### Navegação
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| expo-router | ~6.0.23 | Roteamento baseado em arquivos |
| expo-linking | ~8.0.11 | Deep linking |
| react-native-screens | ~4.16.0 | Telas nativas otimizadas |
| react-native-safe-area-context | ~5.6.0 | Gerenciamento de área segura |

### Interface e Componentes
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @expo/vector-icons | ^15.0.3 | Biblioteca de ícones |
| @expo-google-fonts/inter | ^0.4.2 | Fonte Inter via Google Fonts |
| expo-font | ~14.0.11 | Carregamento de fontes customizadas |
| expo-linear-gradient | ~15.0.8 | Gradientes lineares |
| expo-status-bar | ~3.0.9 | Gerenciamento da barra de status |
| react-native-currency-input | ^1.1.1 | Input formatado para valores monetários |

### Persistência de Dados
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| expo-sqlite | ~16.0.10 | Banco de dados SQLite local |

### Utilitários
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| dayjs | ^1.11.20 | Manipulação e formatação de datas |
| expo-constants | ~18.0.13 | Acesso a constantes do sistema |

### Dependências de Desenvolvimento
| Biblioteca | Versão | Descrição |
|------------|--------|-----------|
| @types/react | ~19.1.10 | Tipos TypeScript para React |
| typescript | ~5.9.2 | Compilador TypeScript |

## Funcionalidades

- **Criar Metas**: Defina um nome e um valor alvo para sua meta financeira
- **Editar Metas**: Atualize nome e valor de metas já criadas
- **Remover Metas**: Exclua metas junto com suas transações (cascade)
- **Registrar Transações**: Adicione entradas ou saídas com observação opcional
- **Acompanhar Progresso**: Visualize o percentual acumulado em relação ao valor alvo
- **Resumo Geral**: Veja o total, entradas e saídas consolidados na tela inicial
- **Histórico**: Consulte as últimas transações de cada meta

## Armazenamento

O aplicativo utiliza [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) para persistência local dos dados, não requerendo conexão com servidor ou banco de dados externo. Todos os dados são armazenados no dispositivo do usuário.

O esquema de dados possui duas tabelas principais:

- **targets**: armazena as metas (`id`, `name`, `amount`, `created_at`, `updated_at`)
- **transactions**: armazena as transações relacionadas a uma meta (`id`, `target_id`, `amount`, `observation`, `created_at`, `updated_at`), com `ON DELETE CASCADE` para remover transações junto com a meta.

---

Desenvolvido com base em projeto da [Rocketseat](https://www.rocketseat.com.br/)

## Ambiente
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## Autor

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com
* [Linkedin](https://www.linkedin.com/in/enzofelyx/)

---

# Target (English Version)

Mobile application for creating and tracking financial goals, developed based on a [Rocketseat](https://www.rocketseat.com.br/) project.

## About the Project

Target is a mobile application that allows users to create financial goals and track progress by recording deposit and withdrawal transactions. With it, you can:

- Create financial goals with a name and target amount
- Record input (deposit) and output (withdrawal) transactions
- View a consolidated summary (total, inputs, and outputs)
- Track the progress of each goal as a percentage
- Edit and remove existing goals
- Browse the transaction history for each goal
- Local data persistence using SQLite

## Technologies Used

| Technology | Version | Description |
|------------|---------|-------------|
| React Native | 0.81.5 | Framework for mobile development |
| TypeScript | 5.9.2 | JavaScript superset with static typing |
| Expo | ~54.0.33 | Platform for React Native development |
| Expo Router | ~6.0.23 | File-based routing |
| React | 19.1.0 | Library for building interfaces |

## Prerequisites

Before you begin, you will need to have the following tools installed on your machine:

- [Node.js](https://nodejs.org/en/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- [Android Studio](https://developer.android.com/studio) (for Android emulator) or [Xcode](https://developer.apple.com/xcode/) (for iOS emulator - macOS only)
- Physical device with [Expo Go](https://expo.dev/client) installed (optional)

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project folder
cd target

# Install dependencies
npm install
```

## Running the Project

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web
npm run web
```

## Project Structure

```
target/
├── src/
│   ├── app/                    # Routes (Expo Router)
│   │   ├── _layout.tsx         # Root layout and DB initialization
│   │   ├── index.tsx           # Home screen (goal list and summary)
│   │   ├── target.tsx          # Goal create/edit screen
│   │   ├── in-progress/
│   │   │   └── [id].tsx        # Goal details and transactions
│   │   └── transaction/
│   │       └── [id].tsx        # New transaction screen
│   ├── components/             # Reusable components
│   ├── database/               # SQLite access layer
│   │   ├── migrate.ts          # Table creation
│   │   ├── useTargetDatabase.ts
│   │   └── useTransactions.ts
│   ├── theme/                  # Colors and fonts
│   └── utils/                  # Utility functions
├── assets/                     # Images and icons
├── android/                    # Native Android project
└── ios/                        # Native iOS project
```

## Libraries Used

### Navigation
| Library | Version | Description |
|---------|---------|-------------|
| expo-router | ~6.0.23 | File-based routing |
| expo-linking | ~8.0.11 | Deep linking |
| react-native-screens | ~4.16.0 | Optimized native screens |
| react-native-safe-area-context | ~5.6.0 | Safe area management |

### Interface and Components
| Library | Version | Description |
|---------|---------|-------------|
| @expo/vector-icons | ^15.0.3 | Icon library |
| @expo-google-fonts/inter | ^0.4.2 | Inter font via Google Fonts |
| expo-font | ~14.0.11 | Custom font loading |
| expo-linear-gradient | ~15.0.8 | Linear gradients |
| expo-status-bar | ~3.0.9 | Status bar management |
| react-native-currency-input | ^1.1.1 | Formatted input for currency values |

### Data Persistence
| Library | Version | Description |
|---------|---------|-------------|
| expo-sqlite | ~16.0.10 | Local SQLite database |

### Utilities
| Library | Version | Description |
|---------|---------|-------------|
| dayjs | ^1.11.20 | Date manipulation and formatting |
| expo-constants | ~18.0.13 | Access to system constants |

### Development Dependencies
| Library | Version | Description |
|---------|---------|-------------|
| @types/react | ~19.1.10 | TypeScript types for React |
| typescript | ~5.9.2 | TypeScript compiler |

## Features

- **Create Goals**: Define a name and a target amount for your financial goal
- **Edit Goals**: Update name and amount of existing goals
- **Remove Goals**: Delete goals along with their transactions (cascade)
- **Record Transactions**: Add input or output entries with an optional note
- **Track Progress**: See the accumulated percentage toward the target amount
- **Overall Summary**: View the consolidated total, inputs, and outputs on the home screen
- **History**: Check the latest transactions for each goal

## Storage

The application uses [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) for local data persistence, not requiring connection to a server or external database. All data is stored on the user's device.

The data schema has two main tables:

- **targets**: stores goals (`id`, `name`, `amount`, `created_at`, `updated_at`)
- **transactions**: stores transactions related to a goal (`id`, `target_id`, `amount`, `observation`, `created_at`, `updated_at`), with `ON DELETE CASCADE` to remove transactions along with the goal.

---

Developed based on a [Rocketseat](https://www.rocketseat.com.br/) project

## Environment
* [Android Studio](https://developer.android.com/studio/install)
* [Github](https://github.com/)
* [Visual Studio Code](https://code.visualstudio.com/)

## Author

* **Enzo Felix** - *Mobile Developer* - [@enzofelyx](https://github.com/EnzoFelyx)
* Email: enzofelyx@gmail.com
* [Linkedin](https://www.linkedin.com/in/enzofelyx/)
