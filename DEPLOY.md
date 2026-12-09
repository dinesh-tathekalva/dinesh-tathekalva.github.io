# Deploy the portfolio

These files are ready for the root of the `master` branch in [`dinesh-tathekalva/dinesh-tathekalva.github.io`](https://github.com/dinesh-tathekalva/dinesh-tathekalva.github.io).

1. Extract the ZIP and copy its contents into the repository root. Replace the existing `index.html` and `Dinesh_Tathekalva_Resume.pdf`. Include `.nojekyll` and the `assets` directory.
2. From the repository root, stage the portfolio files, commit, and push.

   ```sh
   git add .nojekyll index.html styles.css site.js assets Dinesh_Tathekalva_Resume.pdf DEPLOY.md
   git commit -m "Refresh portfolio site"
   git push origin master
   ```

3. After the GitHub Pages deployment completes, visit [dinesh-tathekalva.github.io](https://dinesh-tathekalva.github.io/). The resume continues to use its existing filename and direct URL.

Edit page content in `index.html` and styling in `styles.css`. To update the resume later, replace `Dinesh_Tathekalva_Resume.pdf` with the new PDF.
