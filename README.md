# Kuppa · Coffee Website

A cozy coffee guide built with plain **HTML, CSS and JavaScript**, with **Supabase** for sign-up and login.

Visitors see a landing page with **Login** and **Register**. After registering, they confirm their email, log in, and only then see the full guide to coffees, coffee beans and the best coffee machines.

The look borrows from the Kursor icon: blue gradient tiles, thick navy outlines, flat offset shadows and coral, honey and mint stripes.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Public landing page with Login and Register |
| `auth.html` | Login and Register forms (`?mode=login` or `?mode=register`) |
| `members.html` | The guide. Sends anyone who isn't logged in back to Login |

## Project layout

```
coffee-website/
├── index.html, auth.html, members.html
├── css/style.css
├── js/
│   ├── config.example.js   copy to config.js and add your keys
│   ├── config.js           your keys (git-ignored)
│   ├── supabase-client.js  creates the Supabase client
│   ├── auth.js             login, register, email confirmation
│   ├── members.js          protects and renders the guide
│   └── data.js             all the coffee, bean and machine text
└── assets/svg/             logo, drinks, beans and machines
```

## Connect Supabase

1. In your Supabase project, open **Project Settings > API** (or **API Keys**).
2. Copy `js/config.example.js` to `js/config.js` if it isn't there yet.
3. Paste your **Project URL** and your **anon** or **publishable** key into `js/config.js`. Never use the `service_role` or secret key here.
4. In **Authentication**, keep the **Email** provider on with **Confirm email** turned on.
5. In **Authentication > URL Configuration**, set **Site URL** to where the site runs (for example `http://localhost:5500`) and add `http://localhost:5500/auth.html` to **Redirect URLs**, so the confirmation link brings people back to the login page.

## Run it locally

Supabase auth needs the site served over `http://`, not opened as a file. From this folder:

```bash
python3 -m http.server 5500
```

Then open http://localhost:5500. The VS Code **Live Server** extension works too.

## A note on "members only"

The guide's text lives in `js/data.js`, which loads only after login. Because this is a front-end-only site, someone who knows the file path could still open it directly. For content that must stay private, move it into a Supabase table with Row Level Security that lets only logged-in users read it, and fetch it from `members.js`.

## Edit the content

Everything shown in the guide is in `js/data.js`. Add, remove or reword entries there and the cards update on their own.
