# Pharmacy store

This is a project for two pharmacies: `366` and `gorzdrav`.
They have a similar design and the same business logic.
Therefore, there is one project with support for two themes: `366` and `gz`.

## Environment variables

### Required parameters

- `NUXT_THEME` - Theme name
- `VITE_THEME` - Theme name. The variable is needed to render a shared component without using a NuxtApp instance
- `NUXT_API_INTERNAL_URL` - Api server address
- `NUXT_IS_TINKOFF_AUTH` - Enable Tinkoff authorization
- `NUXT_GTM_ID` - GTM Id
- `NUXT_GTM_AUTH` - GTM auth code
- `NUXT_GTM_PREVIEW` - GTM preview code

### Default parameters (duplicated in `.env.example` file)

- `NUXT_THEME=366` (or `NUXT_THEME=gz`, `NUXT_THEME=lot`)
- `VITE_THEME=366` (or `VITE_THEME=gz`, `NUXT_THEME=lot`)
- `NUXT_API_INTERNAL_URL=http://gitlab.test.env:4040/api`
- `NUXT_API_MEDIA_URL=http://gitlab.test.env:8070/api/v1/multimedia/media/downloadFile`
- `NUXT_IS_TINKOFF_AUTH=true`

## Step by step to run locally

1. Install NodeJS, NPM
2. Create a copy of the file `.env.example` and rename it `.env.dev`
3. Run the `npm i` command in the console
4. Run the `npm run dev` command in the console. You can run a project with a specific theme without changing the `.env` file using the commands:
   - `npm run dev-366` - launching a project with the `366 theme`
   - `npm run dev-gz` - launching a project with the `gorzdrav theme`
   - `npm run dev-lot` - launching a project with the `lot theme`
5. If you need a storybook, then run the `npm run storybook` command in the console

## Project features

- Auto import disabled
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
