# Michael Farmer Resume

This is a React-based resume website built with Vite and Framer Motion.

## Project Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Locally**:
    ```bash
    npm run dev
    ```

## deployment to GitHub Pages

This project is pre-configured for deployment to GitHub Pages.

1.  **Create a GitHub Repository** for this project.
2.  **Push the code** to your repository:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/<your-username>/<repo-name>.git
    git push -u origin main
    ```
3.  **Update `package.json`**:
    *   Open `package.json`.
    *   Change the `"homepage"` field to your actual GitHub Pages URL:
        ```json
        "homepage": "https://<your-username>.github.io/<repo-name>",
        ```
    *   *Note*: If you are using a custom domain (like example.com), you might need to adjust this or add a CNAME file.

4.  **Deploy**:
    ```bash
    npm run deploy
    ```
    This command will build the project and push the `dist` folder to the `gh-pages` branch.

5.  **GitHub Settings**:
    *   Go to your repository on GitHub.
    *   Go to **Settings** > **Pages**.
    *   Ensure the **Source** is set to `Deploy from a branch` and the branch is `gh-pages` / `root`.

## Customization

*   **Content**: Edit files in `src/components/` to update your resume details.
*   **Styles**: Edit `src/index.css` to change the theme/colors.
