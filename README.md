# Target

App de metas financeiras em React Native: crie uma meta, registre o que guardou e acompanhe o progresso. Tudo fica no aparelho.

**Português** · [English](README.en.md)

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

| Início | Meta | Nova transação |
|:---:|:---:|:---:|
| <img src="docs/screenshots/inicio.png" width="230" alt="Tela inicial com o total guardado e a lista de metas"> | <img src="docs/screenshots/meta.png" width="230" alt="Meta de viagem com 58% do valor e as transações"> | <img src="docs/screenshots/transacao.png" width="230" alt="Formulário para guardar ou resgatar um valor"> |

> **Situação:** projeto de estudo concluído, feito a partir de um projeto da Rocketseat. As imagens são do app aberto no navegador, com dados de exemplo.

## O que faz

- **Metas:** nome e valor alvo, que dá para editar ou remover.
- **Guardar e resgatar:** cada transação entra na meta, com um motivo opcional.
- **Progresso:** quanto já foi guardado, o valor alvo e a porcentagem.
- **Resumo geral:** total, entradas e saídas de todas as metas.
- **Sem conta e sem internet:** os dados ficam num banco SQLite no aparelho.

## Decisões técnicas

### O saldo não é guardado, é calculado

O valor atual e a porcentagem de cada meta saem de uma consulta que soma as transações. Não existe um campo de saldo para ficar desatualizado.

**O que pesou:** a soma é refeita a cada abertura da tela. Em troca, apagar uma transação corrige o progresso sozinho.

### Resgate é uma transação negativa

Guardar e resgatar usam a mesma tabela, e só o sinal do valor muda. O resumo separa entradas e saídas numa consulta só.

**O que pesou:** duas tabelas deixariam o tipo explícito, mas toda soma precisaria juntar as duas.

### O banco apaga as transações da meta

A ligação entre as tabelas usa `ON DELETE CASCADE`, então remover uma meta remove o histórico dela.

**O que pesou:** no SQLite, essa regra vem desligada. Por isso o app a liga ao abrir o banco.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) 20.19 ou superior
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (iOS apenas em macOS)

### Instalação e execução

```bash
git clone https://github.com/EnzoFelyx/target.git
cd target
npm install
npm run android   # gera e abre o app no Android
npm run ios       # o mesmo, no iOS
npm start         # servidor de desenvolvimento (com o app já instalado)
```

## Stack e estrutura

| Tecnologia | Papel no projeto |
|---|---|
| React Native, Expo e TypeScript | Base do app |
| Expo Router | Rotas por arquivos |
| expo-sqlite | Banco local |
| react-native-currency-input | Campo de valor em reais |
| Day.js | Datas das transações |

```
src/
├── app/          # Telas: início, meta, progresso e nova transação
├── components/   # Componentes reutilizáveis
├── database/     # Criação das tabelas e consultas de metas e transações
├── theme/        # Cores e fontes
└── utils/        # Formatação de moeda e tipos de transação
```

## Limites conhecidos

- O horário das transações aparece em UTC, e não no fuso do aparelho.
- O formulário avisa quando o valor é zero, mas salva a transação mesmo assim.
- Não há testes automáticos.

## Créditos

Feito a partir de um projeto da [Rocketseat](https://www.rocketseat.com.br/).

## Autor

**Enzo Felix**, engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
