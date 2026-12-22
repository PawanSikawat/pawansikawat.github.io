# Portfolio publishing workflow

Push site updates to `dev` first. For a feature branch, integrate it into `dev` before requesting production review.

Wait for the GitHub Pages workflow for the pushed `dev` commit to succeed. Verify the change at https://pawansikawat.github.io/dev/ and share that preview with the site owner.

Open a pull request from `dev` into `main`. Merge it only after the site owner has reviewed and approved the staged version. A new change to the staged version needs another review. Keep `main` changes on the pull request path.
