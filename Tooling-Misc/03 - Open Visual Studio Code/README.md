# Open Visual Studio Code

> Holberton · projet #3607 · **Holberton Basics**  
> https://intranet.hbtn.io/projects/3607

## Introduction and Context

**Visual Studio Code (VS Code)** is a lightweight, powerful code editor developed by Microsoft. It is highly extensible, supports numerous programming languages, and is popular for its speed and built-in developer tools.

> **Important Note**:  
In this project, you’ll be using **Visual Studio Code for the Web**, which runs inside a **cloud-based Linux sandbox**.  
This means you are **not using the VS Code installed on your local machine**. Instead, your work happens on a **temporary remote Ubuntu server**, accessible through your browser.  
This environment is designed for quick experimentation and learning, but it comes with some **limitations** and **usage constraints**, detailed below.

---

## Learning Objectives

By the end of this project, you will be able to:

- Define what Visual Studio Code is and explain its core functionalities.
- Open and configure a VS Code workspace within a Linux sandbox.
- Use the integrated terminal to perform basic shell commands.
- Install and use extensions from the VS Code marketplace.
- Utilize common shortcuts for navigating and operating within the editor.

---

## Resources

- [Official Visual Studio Code Documentation](https://code.visualstudio.com/docs)

---

## Important Sandbox Notes

- The sandbox environment is **hosted in the cloud** and **runs Ubuntu 22.04** behind the scenes.
- **Each sandbox lasts for 8 hours**. A timer will display at the top. Before it ends, click **“Add More Time”** if needed.
- Once a sandbox **expires or is closed**, all files and settings are permanently **deleted**.
- If you start a **new sandbox**, it will be a **clean slate**, and you will need to repeat setup steps such as extension installations and folder selections.

---


---

## Tasks

### 0. Launch the Sandbox

- **Objective**: Learn how to open the VS Code environment within a Linux sandbox.

- **Instructions**:
  1. Click **Get a Sandbox** from your platform.
  2. Select **New Sandbox**.
  3. Choose the **region closest to your location** for faster response times.
  4. Click **Visual Studio Code** to launch the editor.

- **Expected Outcome**: A Visual Studio Code interface opens in your browser with a remote Ubuntu 22.04 server as the backend.

### 1. Welcome Screen Setup

- **Objective**: Understand and configure the initial Visual Studio Code welcome screen.

- **Instructions**:
  1. You’ll see a welcome screen titled **“Get Started with VS Code for the Web.”**
  2. Choose your preferred color theme (e.g., **Dark**, **Light**, or **High Contrast**).
     - Optionally explore more themes via **Browse Color Themes**.
  3. Click **Mark Done** at the bottom.
  4. Proceed through the rest of the setup or close the welcome tab.

- **Expected Outcome**: You either complete the onboarding flow or skip it, landing on the main VS Code editor.

### 2. Open the `/root` Folder

- **Objective**: Set a working folder as the root workspace in VS Code.

- **Instructions**:
 
  1. In the **Explorer** panel (left sidebar), click **Open Folder**.

	![root](assets/root.jpg)

  2. Type or select `/root` as the folder path.
  3. Click **OK** or **Confirm** to proceed.

	![chooseroot](assets/rootchoose.jpg)

- **Expected Outcome**: The `/root` folder and its contents (e.g., `.cache`, `school`) appear in the Explorer.

### 3. Open a New Terminal

- **Objective**: Launch the integrated terminal inside VS Code.

- **Instructions**:
  1. From the top menu, go to **Terminal → New Terminal**.

![terminal](assets/terminal.jpg)

- **Expected Outcome**: A terminal panel appears at the bottom, ready for command input.

### 4. Use the Integrated Terminal

- **Objective**: Recognize the integrated terminal as a full-featured shell interface.

- **Instructions**:
  - Type and run simple commands like:
    - `pwd`
    - `ls`
  - Reflect on two practical use cases for the terminal during development.

- **Expected Outcome**:
  - Terminal responds correctly (e.g., lists files, shows directory path).
  - Learner identifies valid use cases, such as:
    - Navigating project files
    - Installing tools via command line

### 5. Install a Package

- **Objective**: Learn to install Linux packages using the terminal.

- **Instructions**:
  1. In the terminal, run:
     - `apt-get update`
     - `apt-get install -y tree`
  2. Run `tree` to confirm installation.

- **Expected Outcome**:
  - Terminal prints a tree-like structure of the folder hierarchy.

### 7. Learn Essential Shortcuts

- **Objective**: Master frequently used VS Code keyboard shortcuts.

- **Instructions**:
  1. Try the following shortcuts (for Windows/Linux):
     - New File: `Ctrl + N`
     - Search: `Ctrl + F`
     - Toggle Sidebar: `Ctrl + B`
     - Command Palette: `Ctrl + Shift + P`
     - Markdown Preview: `Ctrl + Shift + V` (while editing `.md` files)
  2. Create a new file, write a few Markdown lines, and test the preview.

- **Expected Outcome**:
  - A split view opens showing rendered Markdown content.

<!-- solution -->
