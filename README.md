PokeAPI - https://pokeapi.co

Endpoints:

- /api/v2/type/{type} - list of Pokemon of a type
- /api/v2/pokemon/{name} - search a Pokemon by name
- /api/v2/pokemon/{id} - details of one Pokemon

Run Application:

npm install
npx expo start
Scan the QR code with the Expo Go app.

Screens

Home screen (app/index.js)
Search screen (app/search.js)
Type list screen (app/type/[type].js)
Detail screen (app/pokemon/[id].js)
