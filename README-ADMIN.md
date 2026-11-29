# Admin panel guide

Open `/admin` on your website (e.g. http://localhost:3000/admin).
Default password: `123456789`

## Change the password (recommended)
Create a file `.env.local` next to package.json:

    ADMIN_PASSWORD=your-strong-password
    ADMIN_SECRET=any-long-random-text

## Where projects are saved
- On your PC / VPS: automatically in the `data/` folder (nothing to set up).
- On Vercel (files cannot be saved there): open your project in Vercel -> Storage -> create a **Blob** store and connect it.
  Vercel adds `BLOB_READ_WRITE_TOKEN` automatically; then redeploy. (This path was written but not tested with a real token.)

## Run
    npm install
    npm run dev      # development
    npm run build && npm start   # production
