import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 350,
    height: 500,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // ✔ Correct path logic
  // When packaged, __dirname becomes: resources/app/
  const distPath = path.join(__dirname, "dist", "index.html");

  win.loadFile(distPath);

  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);
