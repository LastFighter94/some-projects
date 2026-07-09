# Flex Sales Admin

Универсальная панель администратора

## Рекомендуемый IDE и плагины

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Настройки проекта

```sh
npm install
```

### Режим разработки

```sh
npm run dev
```

### Запускает тест а так же билд проекта

```sh
npm run build
```

### Run Headed Component Tests with [Cypress Component Testing](https://on.cypress.io/component)

```sh
npm run test:unit:dev # or `npm run test:unit` for headless testing
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
npm run test:e2e:dev
```

This runs the end-to-end tests against the Vite development server.
It is much faster than the production build.

But it's still recommended to test the production build with `test:e2e` before deploying (e.g. in CI environments):

```sh
npm run build
npm run test:e2e
```

### Линтер [ESLint](https://eslint.org/)

```sh
npm run lint
```

### Возможные ошибки

##### Ошибка при генерации API

Если при выполнении команды ```npm run generate-api``` не отрабатывает успешно и падает, то скорее всего на компьтере не установлена ```java```, скачать актуальную версию можно [здесь](https://www.java.com/ru/download/)

так же качаем версию JDK для mac ARM
https://www.oracle.com/java/technologies/downloads/?er=221886#jdk23-mac

```sh
openapi-generator-cli version-manager set 7.8.0
```

Наглядно увидеть ошибку можно через тестовую генерацию (если все еще не работает)

```sh
npx openapi-generator-cli generate -i https://petstore.swagger.io/v2/swagger.json -g typescript-axios
```
