# Ravintola Babylon

Website for the Babylon restaurants, supermarket counters and packed products. Finnish, English and Arabic.

Astro and TypeScript, built to plain files. No server code and no ordering: Lahti orders go to ravintolababylonlahti.fi.

| Change | File |
|---|---|
| Dishes and prices | `src/data/menu.ts` |
| Packed products | `src/data/products.ts` |
| Restaurants, hours, food points | `src/data/places.ts` |
| Lunch menus | The Babylon admin app, read live from Supabase |

```bash
npm install
npm run dev      # work on it
npm test         # opening hours, week numbers, formats
npm run build    # type check and build to dist/
```

## Putting it on a server

- **Plain files with nginx:** copy `dist/` to `/var/www/babylon` and use `deploy/nginx-static.conf`.
- **Container:** `deploy/deploy.sh` builds it and serves it on 127.0.0.1:8087 behind your web server.

The opening film in `public/film` is pre-rendered. `src/data/film.json` lists its frames.
