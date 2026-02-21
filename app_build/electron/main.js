import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Disable Node integration for security and use contextBridge
function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1024,
        height: 768,
        webPreferences: {
            preload: path.join(__dirname, 'preload.mjs'), // Vite builds this to .mjs
            contextIsolation: true,
            nodeIntegration: false,
        },
        titleBarStyle: 'hiddenInset', // Mac premium look
        backgroundColor: '#0F172A', // Midnight dark
    });

    if (process.env.VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
        // mainWindow.webContents.openDevTools();
    } else {
        // Load the local index.html when not in development
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

import { handleLocalOllama, handleExternalAPI, detectLocalOllama, detectExternalAPI } from './aiService.js';

// IPC Handler stubs for AI functionality
ipcMain.handle('ai:humanizeLocal', async (event, text, tone, url) => {
    console.log('Sending to local Ollama...', text);
    return await handleLocalOllama(text, tone, url);
});

ipcMain.handle('ai:humanizeAPI', async (event, text, tone, apiKey) => {
    console.log('Sending to external API...');
    return await handleExternalAPI(text, tone, apiKey);
});

ipcMain.handle('ai:detect', async (event, engine, text, apiKeyOrUrl) => {
    if (engine === 'local') {
        return await detectLocalOllama(text, apiKeyOrUrl);
    } else {
        return await detectExternalAPI(text, apiKeyOrUrl);
    }
});
