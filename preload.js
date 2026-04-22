'use strict';

const { ipcMain } = require('electron');

// IPC communication for settings management
ipcMain.on('get-settings', (event) => {
    // Logic to get settings goes here
    const settings = { /* settings object */ };
    event.reply('send-settings', settings);
});

ipcMain.on('update-settings', (event, newSettings) => {
    // Logic to update settings goes here
});
