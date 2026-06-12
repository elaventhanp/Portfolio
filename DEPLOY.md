# 🚀 Deploying Elaventhan's Cyber Security Portfolio to GitHub Pages

Since this portfolio is built using static web technology (**HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5**, and **jQuery**), it is fully compatible with free hosting on **GitHub Pages**. Follow these step-by-step instructions to deploy your portfolio.

---

## 🛠️ Step 1: Initialize Git and Commit Files

1. Open your terminal or command prompt inside the project folder (`d:\elaventhan`).
2. Initialize Git:
   ```bash
   git init
   ```
3. Add all files to staging:
   ```bash
   git add .
   ```
4. Commit your files:
   ```bash
   git commit -m "feat: initial deploy of cyber security portfolio website"
   ```

---

## ☁️ Step 2: Create a Repository on GitHub

1. Go to your [GitHub account](https://github.com/) and click the **New** repository button.
2. Name the repository (e.g., `elaventhan-portfolio`).
3. Set the repository visibility to **Public** (required for free GitHub Pages).
4. Leave "Add a README", "Add .gitignore", and "Choose a license" **unchecked** (we already have local files).
5. Click **Create repository**.

---

## 📤 Step 3: Push Your Code to GitHub

Copy the commands shown in the repository setup page or run these commands in your terminal:

1. Link your local directory to the remote GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/elaventhan-portfolio.git
   ```
   *(Be sure to replace `YOUR_GITHUB_USERNAME` with your actual GitHub username).*

2. Rename the branch to `main`:
   ```bash
   git branch -M main
   ```

3. Push the files:
   ```bash
   git push -u origin main
   ```

---

## 🌐 Step 4: Enable GitHub Pages

Once your code is pushed to GitHub, set up hosting:

1. Go to your repository page on GitHub.
2. Click on the ⚙️ **Settings** tab.
3. In the left sidebar under the "Code and automation" section, click on **Pages**.
4. Under the **Build and deployment** section:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Click the dropdown, select `main`, and keep folder as `/ (root)`.
5. Click the **Save** button.

---

## 🎉 Step 5: Access Your Live Website!

1. Wait about 1-2 minutes for GitHub Actions to build and deploy your site.
2. Refresh the **Pages** page. You will see a banner at the top showing your live URL:
   > **Your site is live at:** `https://YOUR_GITHUB_USERNAME.github.io/elaventhan-portfolio/`
3. Click the link to test your interactive terminal console, matrix rain backdrop, project filtration system, and contact forms!
