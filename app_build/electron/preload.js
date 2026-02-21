import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
    humanizeLocal: (text, tone, url) => ipcRenderer.invoke('ai:humanizeLocal', text, tone, url),
    humanizeAPI: (text, tone, apiKey) => ipcRenderer.invoke('ai:humanizeAPI', text, tone, apiKey),
    detect: (engine, text, apiKeyOrUrl) => ipcRenderer.invoke('ai:detect', engine, text, apiKeyOrUrl),
});
