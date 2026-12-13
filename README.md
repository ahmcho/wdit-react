# WhereDidITravel (web app)

The web app for [WhereDidITravel](https://github.com/ahmcho/wdit). Log in, add the places you have been or want to go, and see them as pins on a map. Click a pin to open the trip.

**Demo:** https://travel.481314.xyz

## Features

- Register, log in, and reset your password by email
- Add, edit and delete trips with a place name and rating
- Trips shown as clustered markers on an OpenStreetMap map
- Locate button to center the map on your position

## Tech

- [React](https://reactjs.org/) 17 with [Redux](https://redux.js.org/) and [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Router](https://reactrouter.com/)
- [Material-UI](https://v4.mui.com/) 4 for components
- [Leaflet](https://leafletjs.com/) with [react-leaflet](https://react-leaflet.js.org/) and [leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster)
- [axios](https://axios-http.com/) for API calls

The API base URL is set in `src/api/wdit.js`. It points at the WhereDidITravel API.

## Running locally

Requires Node 16 or newer. The API must be running (see the [wdit](https://github.com/ahmcho/wdit) repository).

```sh
npm install --legacy-peer-deps
npm run dev        # development server with hot reload, http://localhost:3000
```

To serve a production build:

```sh
npm run build
npm start          # serves build/ on PORT (default 8080)
```

## Tests

```sh
npm test
```

Tests use Create React App's Jest setup.
