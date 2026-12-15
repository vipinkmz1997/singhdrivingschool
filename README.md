# Singh Driving School website (for the developer)

This is a static Jekyll site, so GitHub Pages builds it automatically with no build tools needed.

- `_data/*.yml` holds all the text, numbers and photo paths, with one file per page section. `index.html` is only the template.
- `assets/uploads/` holds the photos. Pages CMS uploads new photos here.
- `.pages.yml` is the Pages CMS config. It turns those files into a simple form-based editor.
- `CLIENT-GUIDE.md` is the how-to for the client.

## Deploy on GitHub Pages (free)
1. Create a **public** repo, e.g. `singhdrivingschool`. Pages is free only for public repos on the Free plan.
2. Upload all files in this folder, including `.pages.yml`.
3. Go to Settings → Pages → Source: *Deploy from a branch* → `main` / root.
4. The site goes live at `https://<username>.github.io/singhdrivingschool/`.
   To get a cleaner URL, name the repo `<username>.github.io` instead. A custom domain can be added later under Settings → Pages.

## Client editing (Pages CMS, free)
1. Go to https://app.pagescms.org, sign in with GitHub and open the repo.
2. Go to Settings → Collaborators and invite the client by email. They don't need a GitHub account.
3. Send them `CLIENT-GUIDE.md`.

## Local preview
`jekyll serve`, then open http://localhost:4000
