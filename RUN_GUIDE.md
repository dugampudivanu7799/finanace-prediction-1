# How to Run this Project in VS Code (Step-by-Step Guide)

Follow these instructions to open, set up, and run the project manually inside Visual Studio Code.

---

## Step 1: Open the Project in VS Code

1. Launch **Visual Studio Code**.
2. Click on **File** in the top menu and select **Open Folder...** (or press `Ctrl + K` then `Ctrl + O`).
3. Navigate to and select the project's inner directory:
   `c:\Users\venug\OneDrive\Desktop\project venu\venu`
4. Click **Select Folder**.

---

## Step 2: Open the Integrated Terminal

1. In VS Code, open the integrated terminal:
   - Go to the top menu: **Terminal** -> **New Terminal**.
   - Or use the keyboard shortcut: Press **``Ctrl + ` ``** (Control + Backtick).

---

## Step 3: Install Dependencies

Since this project runs on **React 19** and uses some plugins designed for older versions, standard installation will fail due to package conflicts. You must run:

```bash
npm install --legacy-peer-deps
```

*Note: This downloads all required node modules inside the `node_modules` directory.*

---

## Step 4: Run the Project in Development Mode

To start the local development server, run the following command in the terminal:

```bash
npm run dev
```

You should see output similar to this:
```text
   ▲ Next.js 15.2.4
   - Local:        http://localhost:3000
   - Network:      http://192.168.176.203:3000

 ✓ Starting...
 ✓ Ready in 5.4s
```

---

## Step 5: View the Web App in Your Browser

Open your web browser (Chrome, Edge, Firefox, etc.) and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🛠️ Other Useful Commands

### To Build for Production:
Before deploying to production, compile and optimize the build:
```bash
npm run build
```

### To Run the Production Build Locally:
To test the optimized production build locally:
```bash
npm run start
```

---

## 🔍 Troubleshooting & Execution Policies
If you get an error when running `npm`:
> *"npm.ps1 cannot be loaded because running scripts is disabled on this system..."*

Use `npm.cmd` instead:
- **Install**: `npm.cmd install --legacy-peer-deps`
- **Run**: `npm.cmd run dev`
