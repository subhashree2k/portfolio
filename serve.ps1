param([int]$Port = 5500)

$ip = [System.Net.IPAddress]::Loopback
$server = New-Object System.Net.Sockets.TcpListener $ip, $Port

try {
    $server.Start()
    Write-Output "HTTP Server listening on http://localhost:$Port/"
} catch {
    Write-Output "Failed to start on port ${Port} - $_"
    exit 1
}

$baseDir = $PSScriptRoot
if (-not $baseDir) { $baseDir = (Get-Location).Path }

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".pdf"  = "application/pdf"
    ".ico"  = "image/x-icon"
}

try {
    while ($true) {
        try {
            $client = $server.AcceptTcpClient()
            $stream = $client.GetStream()
            $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)

            $requestLine = $reader.ReadLine()
            if (-not $requestLine) {
                $client.Close()
                continue
            }

            # Consume headers safely
            while (($line = $reader.ReadLine()) -and $line.Length -gt 0) {}

            $parts = $requestLine.Split(" ")
            if ($parts.Length -lt 2) {
                $client.Close()
                continue
            }

            $rawPath = $parts[1].Split("?")[0]
            $urlPath = [System.Uri]::UnescapeDataString($rawPath)

            if ($urlPath -eq "/" -or $urlPath -eq "") {
                $urlPath = "/index.html"
            }

            $relativePath = $urlPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
            $filePath = [System.IO.Path]::Combine($baseDir, $relativePath)

            if ([System.IO.File]::Exists($filePath)) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $mime = $mimeTypes[$ext]
                if (-not $mime) { $mime = "application/octet-stream" }

                $bytes = [System.IO.File]::ReadAllBytes($filePath)
                $header = "HTTP/1.1 200 OK`r`n" +
                          "Content-Type: $mime`r`n" +
                          "Content-Length: $($bytes.Length)`r`n" +
                          "Access-Control-Allow-Origin: *`r`n" +
                          "Connection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)

                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($bytes, 0, $bytes.Length)
            } else {
                # 404 response
                $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $header = "HTTP/1.1 404 Not Found`r`n" +
                          "Content-Type: text/plain`r`n" +
                          "Content-Length: $($notFound.Length)`r`n" +
                          "Connection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)

                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($notFound, 0, $notFound.Length)
            }

            $stream.Flush()
            $client.Close()
        } catch {
            # Safely catch client disconnects/aborts and keep the server running
            if ($client) {
                try { $client.Close() } catch {}
            }
        }
    }
} finally {
    $server.Stop()
}
