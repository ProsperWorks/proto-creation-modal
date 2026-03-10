## Command Usage

When a user says:

- "run new prototype"

Execute commands with proper permissions.

### run new prototype

- Creates a new git branch following best practices: saves current work, updates main, and creates a fresh branch.
- THEN create a new prototype based on the Figma design link (MCP), uploaded images, or instructions.

**Steps:**

1. Ask user to provide a Figma design link, or upload an image, or give any instructions/brief, or all together.

2. Inform user that a new branch is going to be created first for the new prototype.

3. Check current branch status by running `git branch`

4. If user is on a feature branch (NOT on main):

   - Check for uncommitted changes with `git status`
   - If there are uncommitted changes:
     - Ask user for a commit message
     - Run `git add .` to stage all changes
     - Run `git commit -m "[commit message]"` to commit
   - Run `git fetch` to update remote references
   - Check if the branch exists on remote with `git ls-remote --heads origin [branch-name]`
   - If branch exists on remote and has unpushed commits:
     - Ask user if they want to push
     - If yes, run `git push`
   - Switch to main branch with `git checkout main`

5. Check if main is up to date:

   - Run `git fetch`
   - Compare local and remote refs
   - If main is behind remote, run `git pull` to update

6. Create new branch:

   - Ask user for the new branch name
     - If user enters the new branch name with spacing, automatically fill the spacing with "-" (hyphens) in the name to pass the ref format requirement.
   - Run `git checkout -b [new-branch-name]`

7. Verify the branch was created:

   - Run `git branch` to show all branches
   - Confirm the current branch with `git branch --show-current`

8. Once confirmed being on the new branch, start localhost:

   - Run `npm start`
   - Once successfully started, launch the localhost in the Cursor in-app browser

9. Start creating a prototype with what was given from user on the step 1.

10. Once the prototype is created, make sure that it is running and no errors. Otherwise, refresh the browser and inform user it is all successfully done.

**Important notes:**

- Always check for uncommitted changes before switching branches
- Always update main before creating a new branch from it
- Validate that the branch name is not empty and doesn't already exist
- Provide clear feedback at each step
- When pushing:
  - **Permissions Required:** `all` - Git push requires full system access to authenticate with GitHub (access to macOS Keychain, SSH agents, and credential helpers)
