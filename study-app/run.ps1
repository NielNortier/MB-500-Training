<#
  Runs npm / pa for the study app from a local build folder.

  The repo lives on Google Drive, which can't hold node_modules, so this script
  mirrors the source to %LOCALAPPDATA%\mb500-study\app, runs the command there,
  and copies back the files the tools change (lock file, power.config.json, src\generated).

  Examples:
    .\run.ps1 install                 # npm install
    .\run.ps1 dev                     # local dev server on http://localhost:3000
    .\run.ps1 build                   # code app build -> local dist\
    .\run.ps1 artifact                # artifact build -> study-app\dist-artifact\ (copied back for publishing)
    .\run.ps1 push                    # build and pa app push to the UDE environment
    .\run.ps1 pa app add data-source --connector dataverse --table mbs_studyprogress
#>
# No param() block on purpose: arguments such as -e must reach pa/npm untouched.
if ($args.Count -lt 1) { throw 'Usage: .\run.ps1 <install|dev|build|artifact|push|pa|npm> [args...]' }
$Command = $args[0]
$Rest = @($args | Select-Object -Skip 1)

$ErrorActionPreference = 'Stop'
$src = $PSScriptRoot
$work = Join-Path $env:LOCALAPPDATA 'mb500-study\app'
New-Item -ItemType Directory -Force $work | Out-Null

# Repo -> local (source only). /XD keeps local node_modules and build output.
robocopy $src $work /MIR /XD node_modules dist dist-artifact /XF run.ps1 /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy to the build folder failed ($LASTEXITCODE)" }

Push-Location $work
try {
  if (-not (Test-Path node_modules) -and $Command -ne 'install') { npm install --no-fund --no-audit; if ($LASTEXITCODE) { throw 'npm install failed' } }
  switch ($Command) {
    'install'  { npm install --no-fund --no-audit @Rest }
    'dev'      { npm run dev }
    'build'    { npm run build }
    'artifact' { npm run build:artifact }
    'push'     { npm run build; if (-not $LASTEXITCODE) { pa app push @Rest } }
    'pa'       { pa @Rest }
    'npm'      { npm @Rest }
    default    { throw "Unknown command '$Command'" }
  }
  $code = $LASTEXITCODE
}
finally { Pop-Location }

# Local -> repo: only what the tools write.
foreach ($f in 'package.json', 'package-lock.json', 'power.config.json') {
  $p = Join-Path $work $f
  if (Test-Path $p) { Copy-Item $p (Join-Path $src $f) -Force }
}
foreach ($d in 'src\generated', '.power') {
  if (Test-Path (Join-Path $work $d)) {
    robocopy (Join-Path $work $d) (Join-Path $src $d) /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
  }
}
if ($Command -eq 'artifact' -and (Test-Path (Join-Path $work 'dist-artifact'))) {
  robocopy (Join-Path $work 'dist-artifact') (Join-Path $src 'dist-artifact') /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
}
exit $code
