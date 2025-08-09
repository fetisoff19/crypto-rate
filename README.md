# Crypto Rate App

Full stack app for viewing the current prices of cryptocurrency pairs.

## Setup
First, create `.env` files in apps/frontend and apps/backend dirs following the `example.env` files. Don't forget to add the token for the api `pro-api.coinmarketcap.com`
* `COIN_MARKET_CAP_TOKEN={your_token for CoinMarketCap API}`

Second, change dir to `envs` and execute the command `docker compose up -d`. Important: docker must be running on your device.

Finally, move to root dir and execute the command: `pnpm i && pnpm run migrate`.

## Development
Start the project using commands: `pnpm run dev:frontend` and  `pnpm run dev:backend`.

## Test
Test the project using command: `pnpm run test`.

## Potential improvements
* Improving the Fetch module in terms of error handling, adding attempts, etc
* Supporting multi providers and complex API
* Ability to configure crypto pairs, multiple providers and tokens
* Informing the administrator about token expiration or provider errors
* Implementation of logic for receiving data on prices for supported currencies every X minutes and storing this data in the DB.
This solution will allow you to always have up-to-date prices and your own history of their changes to show to users
* Real-time data updates
* Adding logs and health check
* Setup for deploy

## Explanation of choose
The choice of tools and libraries is determined by the potential growth of the application.
* Using a monorepo for small and medium-sized web applications allows centralized management of common code and dependencies, which speeds up the development and build process
* NestJS is well suited for quickly creating a reliable backend with a pre-thought-out architecture and a large number of special libraries
* ReactJS was chosen for its component approach, which simplifies the development of interfaces, as well as for the high performance provided by the virtual DOM. 
Thanks to its huge community and ecosystem, it provides many tools for creating applications of varying complexity
* Redis was chosen due to the need for data caching, as well as for implementing queues that reduce the load on the application
* Despite its low use in the application, PostgreSQL was chosen with an eye to future improvements. 
This is a reliable database that ensures integrity and the ability to quickly process data





