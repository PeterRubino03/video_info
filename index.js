const electron = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const {app, BrowserWindow} = electron;


app.on('ready', function(){
    // console.log("App is now ready!");
    const mainWindow = new BrowserWindow({
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });
    mainWindow.loadURL('file://' + __dirname + '/index.html');
});
ipcMain.on('video:submit', (event, path) => {
    ffmpeg.ffprobe(path, (err, metadata) => {
        console.log("Video duration is: ", metadata.format.duration);
    });
});