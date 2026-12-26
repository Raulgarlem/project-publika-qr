# PublikaQR | Local QR generation validation

**Task:** PLN-QR-01 · **Status:** Automated library checks passed. Browser and phone checks pending.

## MVP decision

Use `qrcode@1.5.4` (MIT) for local PNG generation. The package provides a browser entry point and a canvas-backed `toDataURL` method. The frontend can export the image without sending the URL to a QR service. Use a 512 × 512 PNG, a four-module quiet zone, and error correction level M as the initial settings. See the [library documentation](https://github.com/soldair/node-qrcode#browser-api) and [package metadata](https://github.com/soldair/node-qrcode/blob/master/package.json).

Validate the input as an absolute HTTP or HTTPS URL in the application. Trim surrounding whitespace and preserve the remaining input in the QR payload. Keep the existing generic QR generator and published-catalog workflows linked to their respective requirements in the [MVP scope](02-mvp-scope.md).

## Automated checks

Executed with Node.js 24.18.0 and an independent decoder (`jsqr@1.4.0`). The test parses the generated PNG with `pngjs@7.0.0`, checks its dimensions, and compares the decoded payload to the original URL.

| Case | Observed result |
| --- | --- |
| Absolute HTTPS and HTTP URLs | Both decoded exactly |
| Query parameters and fragment | Preserved exactly |
| Percent-encoded URL and raw Unicode URL | Both decoded exactly |
| Long query with a 360-character value | Decoded exactly |
| Empty input, missing scheme, relative path, incomplete URL, JavaScript scheme, and mailto scheme | All rejected by the test validator |
| Empty input sent directly to the encoder | Encoder rejected the request |

### Reproduce

The [validation script](../scripts/validate-qr.cjs) runs without the application or an external QR API. Install the test packages in a temporary directory:

```powershell
$qrProbeDir = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
npm install --prefix $qrProbeDir --no-audit --no-fund qrcode@1.5.4 pngjs@7.0.0 jsqr@1.4.0
$env:NODE_PATH = Join-Path $qrProbeDir 'node_modules'
node scripts/validate-qr.cjs
```

## Integration checks

- [x] Generate and independently decode PNG output with exact URL equality.
- [x] Exercise invalid inputs with the proposed HTTP(S) validator.
- [ ] Verify the browser canvas path, the actual PNG download, and validation feedback in the frontend.
- [ ] Scan a downloaded PNG with a phone camera and verify that the correct URL opens.
- [ ] Verify that a QR for a published catalog still opens the updated catalog after republication at the same public URL.

The browser and phone checks cover FR-13, FR-14, and NFR-18. The republication check depends on the stable public URL and QR requirements in FR-29 and FR-30.
