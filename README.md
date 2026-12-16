# Task-4-Elevate-Labs-Git-Version-Control-

<img width="1908" height="1078" alt="Screenshot 2026-12-16 202941" src="https://github.com/user-attachments/assets/5e8b393f-db4d-47d5-8eee-907d85b07b04" />

## Professional DevOps Portfolio Website

**Organization:** Elevate Labs – DevOps Internship

**Objective:** Manage a DevOps project using Git and GitHub best practices.

## 1. Project Overview

This project demonstrates Git version control by creating and managing a professional DevOps Portfolio Website.

The main purpose is to understand how developers maintain code history, make website changes safely, create branches, and merge updated code without losing the previous working version.

## 2. Technologies Used

- Git
- GitHub
- HTML5
- CSS3
- JavaScript
- GitHub Pages

## 3. Project Objective

- Initialize a local Git repository.
- Push the project to GitHub.
- Maintain separate main, dev, and feature branches.
- Make website changes without directly modifying the stable main branch.
- Use Pull Requests to review and merge changes.
- Preserve previous code using Git commit history.
- Use `.gitignore` to exclude unnecessary files.
- Use Git tags to identify project versions.
- Document the complete workflow using Markdown.

## 4. Project Structure

```text
Task-4-DevOps-Git-Project/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## 5. Git Version Control Workflow

### Step 1: Initialize Repository

```bash
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Create Main Branch

```bash
git branch -M main
```

### Step 3: Connect GitHub Repository

```bash
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

### Step 4: Create Development Branch

```bash
git checkout -b dev
git push -u origin dev
```

### Step 5: Create Feature Branch

```bash
git checkout -b feature/update-website
```

Make website modifications and commit the changes:

```bash
git add .
git commit -m "Update portfolio website design"
git push -u origin feature/update-website
```

### Step 6: Pull Request and Merge

- Create a Pull Request on GitHub.
- Review the updated website code.
- Merge the feature branch into the dev branch.
- After testing, merge dev into main.

### Step 7: Preserve Previous Code

Git maintains commit history, allowing developers to inspect previous versions and restore earlier working code when required.

Useful commands:

```bash
git log --oneline
git status
git diff
git revert COMMIT_ID
```

### Step 8: Git Ignore and Tags

Create a `.gitignore` file to exclude unnecessary files.

Example:

```gitignore
.DS_Store
Thumbs.db
*.log
.env
.vscode/
```

Create a version tag:

```bash
git tag -a v1.0 -m "Version 1.0"
git push origin v1.0
```

## 6. Website Deployment

The portfolio website is hosted using GitHub Pages.

**GitHub Repository:**

https://github.com/pradeepgola954-oss/Task-4-Elevate-Labs-Git-Version-Control-

**Live Website:**

https://pradeepgola954-oss.github.io/Task-4-Elevate-Labs-Git-Version-Control-/

## 7. Deliverables

- GitHub repository with project source code.
- Proper commit history.
- Main, dev, and feature branching workflow.
- Pull Request and merge workflow.
- README.md documentation.
- `.gitignore` configuration.
- Git version tags.
- GitHub Pages deployment.
- Project screenshots.

## 8. Interview Questions

1. What is Git?
2. What is the difference between merge and rebase?
3. What is a Pull Request?
4. How do you resolve merge conflicts?
5. What are Git tags?
6. What is Git workflow?
7. Explain git stash.
8. What is the use of `.gitignore`?

## 9. Conclusion

This project demonstrates the fundamentals of Git and GitHub version control, including branching, commits, Pull Requests, merging, and maintaining previous versions of source code.

The project helps understand how development teams collaborate and manage website updates safely using Git best practices.

**Project completed as part of the Elevate Labs DevOps Internship – Task 4.**
