$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
npm run dev -- --host 127.0.0.1 *> frontend-run.log
