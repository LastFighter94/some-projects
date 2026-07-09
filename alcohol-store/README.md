# Винный магазин

## Environment variables

### Required parameters

- `NUXT_API_INTERNAL_URL` - Api server address

### Default parameters (duplicated in `.env.example` file)

- `NUXT_API_INTERNAL_URL=http://devws.flex-infra.ru:8072`

## Step by step to run locally

1. Install NodeJS, NPM
2. Create a copy of the file `.env.example` and rename it `.env`. **Check with your Team Lead to ensure your data is up-to-date!**
3. Run the `npm i` command in the console
```bash
# npm
npm install
```
4. Run the `npm run dev` command in the console. Start the development server on `http://localhost:3000`:
```bash
# npm
npm run dev
```
5. If you need a storybook, then run the `npm run storybook` command in the console
```bash
# npm
npm run storybook
```

## Project features

- The project structure doesn't respect the Nuxt structure
- The project is built on a simplified architecture of the Feature-Sliced Design methodology.

## Project structure

> To understand the structure of this project, you need to superficially study the architectural methodology of Feature-Sliced Design on their [official website](https://feature-sliced.design/).
> Our architecture is similar, but much simplified

1. `pages` - project pages and components used only within pages
2. `shared` - shared folder where ui, modules, utilities and other reusable items in the project are stored
    - `ui` - UI components, data formatting functions
    - `lib` - auxiliary and infrastructural code
    - `api` - communication with external APIs, backend API methods
    - `model` - business logic and data storage, as well as functions to manipulate this data
3. `public` - the public/ directory is used to serve your website's static assets.
4. `server` - the server/ directory is used to register API and server handlers to your application.

## Component structure

1. `component.vue` - Sing-File Components
2. `component.vue` - Public API
3. `component.stories.ts` - Storybook component

## Production

Build the application for production:

```bash
# npm
npm run build
```

Locally preview production build:

```bash
# npm
npm run preview
```