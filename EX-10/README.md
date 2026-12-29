# Experiment 10 — Prepare a project for GitHub

This practical demonstrates the files and Git checks used to publish a Node.js and MongoDB project. The API implementation is in EX-9. This folder contains a standalone preparation check and example configuration files.

## Files

- `README.md` explains the project and its setup.
- `.gitignore` excludes installed dependencies, local environment files and logs.
- `.env.example` shows the expected configuration without real credentials.
- `prepare.js` checks that the documentation and templates exist and displays the Git status for this folder.

## Run the check

With Node.js and Git installed, run `node prepare.js` from this folder. The Git status is available when the folder is inside a repository.

## Publish workflow

Review `git status` and the intended changes. Stage only the project files, commit with a descriptive message, and push the current branch to the existing remote. Never commit a real `.env` or installed `node_modules`.

For the student API, see EX-9's README for installation, MongoDB configuration, endpoints and integration tests.
