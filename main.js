const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    icon: path.join(__dirname, "icon.ico")  // optional app icon
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);
