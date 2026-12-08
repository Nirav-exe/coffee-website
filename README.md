# ☕ Kuppa · Coffee Website

A cozy, members-only coffee guide built with **plain HTML, CSS and JavaScript**, using **Supabase Auth** for sign-up and login.

Visitors land on a public home page with **Login** and **Register**. After they register, Supabase emails them a confirmation link. Once they confirm and log in, they can open the full guide to coffees, coffee beans and the best coffee machines.

![Kuppa home page](docs/screenshots/home.jpg)

I built this project mainly to **learn Supabase**: how a real backend handles sign-up, email confirmation and login, without writing a server of my own.

## What is Supabase?

<a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase"></a>

[Supabase](https://supabase.com) is an open-source backend platform, often described as an alternative to Firebase. Instead of building and hosting your own server, you get a ready-made backend in the cloud:

- **Postgres database**: a full SQL database for your app's data
- **Auth**: sign-up, login, email confirmation, password resets and social logins
- **Row Level Security (RLS)**: rules in the database that decide which rows each user can read or change
- **Storage, Realtime and Edge Functions**: file uploads, live updates and server-side code when you need them

You talk to it straight from the browser with the `supabase-js` library and a public (publishable) key. RLS keeps that safe, because the key can only do what your rules allow.

### What this project uses

Kuppa uses **Supabase Auth** only:

| Step | supabase-js call |
| --- | --- |
| Register | `auth.signUp()` sends the confirmation email |
| Confirm | The link in the email confirms the account and returns to the site |
| Log in | `auth.signInWithPassword()` |
| Check access to the guide | `auth.getSession()` |
| Log out | `auth.signOut()` |

New users show up in the Supabase dashboard under **Authentication > Users**.

## Features

- **Email sign-up and login** with Supabase Auth, including email confirmation
- **Protected guide page**: anyone who isn't logged in is sent back to the login page, and the guide content only loads after the session check passes
- **16 hand-drawn SVG illustrations** of drinks, beans and brewing gear, all original artwork
- **6 coffees, 4 bean species and 6 coffee machines**, each with strength meters, tasting notes and a recommended pick
- **Responsive design** that works on phones, tablets and desktops, and respects reduced-motion settings
- **No framework and no build step**: just open it with a local server

## Screenshots

| Register | Members' guide |
| --- | --- |
| ![Register page](docs/screenshots/register.jpg) | ![Members' guide](docs/screenshots/guide.jpg) |

## Tech stack

| Part | What's used |
| --- | --- |
| Front end | HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript |
| Auth | [Supabase Auth](https://supabase.com/docs/guides/auth) with email and password |
| Supabase client | [`supabase-js` v2](https://supabase.com/docs/reference/javascript), loaded from the jsDelivr CDN |
| Graphics | Hand-made SVGs |
| Local server | VS Code Live Server |

## How it works

### Sign-up and login flow

```mermaid
sequenceDiagram
    actor U as Visitor
    participant S as Kuppa site
    participant A as Supabase Auth
    participant M as Visitor's inbox

    U->>S: Opens home page (index.html)
    U->>S: Clicks Register, fills in name, email, password
    S->>A: signUp(email, password)
    A-->>S: Account created, not confirmed yet
    S-->>U: "Check your email to confirm"
    A->>M: Sends confirmation link
    U->>M: Opens the email
    M->>A: Clicks the confirmation link
    A-->>U: Email confirmed, redirected back to the site
    U->>S: Logs in on auth.html
    S->>A: signInWithPassword(email, password)
    A-->>S: Session (access token)
    S-->>U: Opens members.html
    S->>A: getSession()
    A-->>S: Valid session
    S-->>U: Loads and shows the coffee guide
```

### Page access

```mermaid
flowchart LR
    A[Visitor opens members.html] --> B{Logged-in session?}
    B -- No --> C[Redirect to auth.html Login]
    B -- Yes --> D[Load js/data.js]
    D --> E[Show coffees, beans and machines]
    C --> F[Log in or Register]
    F --> B
```

## Project structure

```
coffee-website/
├── index.html              Public home page with Login and Register
├── auth.html               Login and Register forms (?mode=login or ?mode=register)
├── members.html            The members-only guide
├── css/
│   └── style.css           All styles
├── js/
│   ├── config.example.js   Template for your Supabase keys (committed)
│   ├── config.js           Your real keys (git-ignored, never committed)
│   ├── supabase-client.js  Creates the Supabase client
│   ├── auth.js             Register, login and email confirmation
│   ├── members.js          Guards the guide and renders the cards
│   └── data.js             All the coffee, bean and machine content
├── assets/svg/             Logo and illustrations
└── docs/screenshots/       Images used in this README
```

## Run it locally

### 1. Get the code

```bash
git clone https://github.com/Nirav-exe/coffee-website.git
```

```bash
cd coffee-website
```

### 2. Create a Supabase project

1. Sign up at [supabase.com](https://supabase.com) and create a new project.
2. Go to **Authentication > Sign In / Providers** and make sure **Email** is enabled with **Confirm email** turned on.
3. Go to **Authentication > URL Configuration**:
   - Set **Site URL** to `http://127.0.0.1:5500`
   - Add `http://127.0.0.1:5500/**` and `http://localhost:5500/**` to **Redirect URLs**

### 3. Add your keys

Copy the example config:

```bash
cp js/config.example.js js/config.js
```

Open `js/config.js` and paste in your values from **Project Settings > API Keys**:

```js
window.SUPABASE_CONFIG = {
  url: 'https://your-project-ref.supabase.co',
  anonKey: 'sb_publishable_...'
};
```

Use the **Publishable** key (or the older **anon** key). **Never use the secret or `service_role` key here.** Supabase blocks secret keys in browsers anyway.

### 4. Start the site

Open the folder in VS Code, right-click `index.html` and choose **Open with Live Server**. The site opens at `http://127.0.0.1:5500`.

Supabase Auth needs the site served over `http://`, so opening the HTML file directly (`file://`) won't work.

## Security

This project is set up so that no private keys end up in the repository.

- **`js/config.js` is git-ignored.** It holds your real Supabase URL and key, and it has never been committed to this repo's history. Only `js/config.example.js`, which contains placeholders, is committed.
- **Only the publishable key is used in the browser.** Supabase designs this key to be public: it can only do what your Row Level Security (RLS) policies allow. The secret and `service_role` keys bypass RLS, so they must never go in front-end code, and Supabase refuses them in browsers.
- **`.env` files are git-ignored too**, in case you add a build step later.
- **User input is escaped** before it is shown on the page, and passwords are handled only by Supabase.

### If you ever leak a secret key

If a secret or `service_role` key is ever committed, pasted publicly or shown in a screenshot, treat it as compromised:

1. In Supabase, go to **Project Settings > API Keys** and **revoke or rotate** that key.
2. Remove it from your code and replace it with the publishable key.
3. Deleting the commit isn't enough, because git history and forks keep copies. Rotating the key is what makes the old one useless.

### Good to know

- The guide text lives in `js/data.js`, which loads only after login. Since this is a front-end-only site, someone who knows the file path could still open it directly. For truly private content, move it into a Supabase table with an RLS policy that only allows `authenticated` users to read it, then fetch it in `members.js`.
- If you add your own database tables, **turn on RLS for every table** before going live.

## Editing the content

Everything in the guide comes from `js/data.js`. Add, remove or reword entries there, and the cards update on their own. Each entry has a name, an image path, a tagline, a description, a strength from 1 to 5 and a few facts.

## Author

**Nirav Niyaran**

- GitHub: [@Nirav-exe](https://github.com/Nirav-exe)
- Instagram: [@niravniyaran](https://www.instagram.com/niravniyaran/)
