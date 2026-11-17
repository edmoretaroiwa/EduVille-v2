# EduVille Library UI upgrade

## Upload these files to `edmoretaroiwa/EduVille-v2`

Replace the existing files at these exact paths:

1. `library.html` (repository root)
2. `assets/css/library.css`
3. `assets/js/library.js`

Do **not** replace `assets/js/library-core.js`. The redesigned page continues using the existing `window.EduLibrary` service and the existing `https://files.eduvillelearning.africa/library-index.json` catalogue.

## GitHub upload steps

1. Open https://github.com/edmoretaroiwa/EduVille-v2
2. Use the branch selector to create `feat/eduville-library-redesign` from `main`.
3. Open each path above, choose the pencil/Edit button, replace the full file contents with the matching file in this package, then choose **Commit changes** and commit to the feature branch (not `main`).
4. Open **Pull requests → New pull request**. Set base to `main` and compare to `feat/eduville-library-redesign`.
5. Review the diff, then create the pull request.

## Notes

- Existing catalogue source, subject/level/year/type filtering and PDF.js reader are retained.
- New UI adds a refreshed visual identity, mobile-first resource cards, popular-search shortcuts, reset filters, keyboard `/` search focus, direct download and new-tab actions.
- Download behavior depends on the file host's response headers; if the browser opens the PDF instead of saving it, use the New tab link and the browser's download control.
- I could not run the website in a browser or commit these files to GitHub from this session. Test the feature branch before merging.
