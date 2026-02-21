"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("api", {
  humanizeLocal: (text, tone, url) => electron.ipcRenderer.invoke("ai:humanizeLocal", text, tone, url),
  humanizeAPI: (text, tone, apiKey) => electron.ipcRenderer.invoke("ai:humanizeAPI", text, tone, apiKey),
  detect: (engine, text, apiKeyOrUrl) => electron.ipcRenderer.invoke("ai:detect", engine, text, apiKeyOrUrl)
});
