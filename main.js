const { app, BrowserWindow, Menu, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// Configuração da aplicação
const isDev = process.env.NODE_ENV === 'development';
let mainWindow;

// Criar janela principal
function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1200,
        minHeight: 700,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            enableRemoteModule: true
        },
        icon: path.join(__dirname, 'assets', 'icon.png'),
        title: 'AGT Sales Pro - Sistema de Faturação Fiscal',
        show: false
    });

    // Carregar a aplicação
    mainWindow.loadFile('index.html');

    // Mostrar quando estiver pronto
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
        
        // Abrir DevTools em desenvolvimento
        if (isDev) {
            mainWindow.webContents.openDevTools();
        }
    });

    // Evento de fechar janela
    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    // Criar menu da aplicação
    createMenu();
}

// Menu da aplicação
function createMenu() {
    const template = [
        {
            label: 'Arquivo',
            submenu: [
                {
                    label: 'Nova Venda',
                    accelerator: 'Ctrl+N',
                    click: () => mainWindow.webContents.send('menu-new-sale')
                },
                {
                    label: 'Backup',
                    click: () => mainWindow.webContents.send('menu-backup')
                },
                { type: 'separator' },
                {
                    label: 'Sair',
                    accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
                    click: () => app.quit()
                }
            ]
        },
        {
            label: 'Gestão',
            submenu: [
                {
                    label: 'Produtos',
                    click: () => mainWindow.webContents.send('menu-products')
                },
                {
                    label: 'Clientes',
                    click: () => mainWindow.webContents.send('menu-clients')
                },
                {
                    label: 'Relatórios',
                    click: () => mainWindow.webContents.send('menu-reports')
                }
            ]
        },
        {
            label: 'Fiscal',
            submenu: [
                {
                    label: 'Configurações AGT',
                    click: () => mainWindow.webContents.send('menu-agt-config')
                },
                {
                    label: 'Verificar Numeração',
                    click: () => mainWindow.webContents.send('menu-check-numbering')
                },
                {
                    label: 'Exportar para AGT',
                    click: () => mainWindow.webContents.send('menu-export-agt')
                }
            ]
        },
        {
            label: 'Ajuda',
            submenu: [
                {
                    label: 'Manual do Usuário',
                    click: () => mainWindow.webContents.send('menu-help')
                },
                {
                    label: 'Sobre',
                    click: () => showAbout()
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

// Mostrar diálogo "Sobre"
function showAbout() {
    dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'Sobre AGT Sales Pro',
        message: 'AGT Sales Pro v1.0.0',
        detail: 'Sistema completo de faturação fiscal para Angola\\n\\nCompatível com AGT (Autoridade Tributária de Angola)\\n\\nDesenvolvido por MiniMax Agent\\n\\n© 2025 - Todos os direitos reservados'
    });
}

// Eventos IPC
ipcMain.handle('save-file-dialog', async (event, defaultPath, filters) => {
    const result = await dialog.showSaveDialog(mainWindow, {
        defaultPath,
        filters
    });
    return result;
});

ipcMain.handle('open-file-dialog', async (event, filters) => {
    const result = await dialog.showOpenDialog(mainWindow, {
        filters,
        properties: ['openFile']
    });
    return result;
});

ipcMain.handle('show-message-box', async (event, options) => {
    const result = await dialog.showMessageBox(mainWindow, options);
    return result;
});

// Eventos do app
app.whenReady().then(() => {
    createMainWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createMainWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// Prevenir navegação externa
app.on('web-contents-created', (event, contents) => {
    contents.on('new-window', (event, navigationUrl) => {
        event.preventDefault();
    });
    
    contents.on('will-navigate', (event, navigationUrl) => {
        const parsedUrl = new URL(navigationUrl);
        
        if (parsedUrl.origin !== 'file://') {
            event.preventDefault();
        }
    });
});

// Configurações de segurança
app.on('certificate-error', (event, webContents, url, error, certificate, callback) => {
    // Em produção, implementar verificação adequada
    if (isDev) {
        event.preventDefault();
        callback(true);
    } else {
        callback(false);
    }
});