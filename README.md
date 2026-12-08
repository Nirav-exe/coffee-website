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
5. Switch the confirmation email to a code: go to **Authentication > Emails**, open the **Confirm signup** template, and replace `{{ .ConfirmationURL }}` with `{{ .Token }}`. For example:

   ```html
   <h2>Confirm your Kuppa account</h2>
   <p>Your confirmation code is:</p>
   <h1>{{ .Token }}</h1>
   ```

   No redirect URLs are needed, because nobody leaves the site to confirm.

## How sign-up works

1. The person registers with their name, email and password.
2. Supabase emails them a confirmation code.
3. They type the code on the same page. That confirms the account and logs them in.
4. If they try to log in before confirming, the site sends a fresh code and asks for it.

## Run it locally

Open the folder in VS Code and start the **Live Server** extension (right-click `index.html` > **Open with Live Server**). Supabase needs the site served over `http://`, not opened as a file.

No VS Code? From this folder run:

```bash
python3 -m http.server 5500
```

Then open http://localhost:5500.

## A note on "members only"

The guide's text lives in `js/data.js`, which loads only after login. Because this is a front-end-only site, someone who knows the file path could still open it directly. For content that must stay private, move it into a Supabase table with Row Level Security that lets only logged-in users read it, and fetch it from `members.js`.

## Edit the content

Everything shown in the guide is in `js/data.js`. Add, remove or reword entries there and the cards update on their own.
