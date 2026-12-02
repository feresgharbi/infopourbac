# Lit audio/lines.json et produit audio/(id).wav avec une voix Windows gratuite et hors ligne.
param([string]$Voice = 'Microsoft Paul')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime] | Out-Null
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | ? { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$s = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$v = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | ? { $_.DisplayName -eq $Voice }
if (-not $v) { throw "voix absente : $Voice" }
$s.Voice = $v
$s.Options.SpeakingRate = 0.97
$lines = [IO.File]::ReadAllText("$PSScriptRoot\audio\lines.json", [Text.Encoding]::UTF8) | ConvertFrom-Json
foreach ($l in $lines) {
  $t = $asTask.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream]).Invoke($null, @($s.SynthesizeTextToStreamAsync($l.text)))
  $t.Wait() | Out-Null
  $st = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($t.Result)
  $f = [IO.File]::Create("$PSScriptRoot\audio\$($l.id).wav")
  $st.CopyTo($f); $f.Close()
}
