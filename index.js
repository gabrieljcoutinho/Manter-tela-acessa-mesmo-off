const { execSync } = require("child_process");

const powershell = `
Add-Type @"
using System;
using System.Runtime.InteropServices;

public class PowerManager {
    [DllImport("kernel32.dll")]
    public static extern uint SetThreadExecutionState(uint esFlags);
}
"@

[PowerManager]::SetThreadExecutionState(0x80000003)
`;

try {
    execSync(
        `powershell -NoProfile -ExecutionPolicy Bypass -Command "${powershell.replace(/"/g, '\\"')}"`,
        { stdio: "ignore" }
    );

    console.log("Tela e computador mantidos ativos.");
    console.log("Pressione Ctrl+C para encerrar.");

    // Mantém o processo Node.js rodando
    setInterval(() => {}, 1000);

} catch (error) {
    console.error("Não foi possível ativar o modo de tela sempre ligada.");
    console.error(error.message);
}