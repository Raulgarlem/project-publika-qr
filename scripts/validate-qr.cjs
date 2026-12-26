const assert = require('node:assert/strict')
const QRCode = require('qrcode')
const { PNG } = require('pngjs')
const decode = require('jsqr')

function validateUrl(input) {
  const value = input.trim()
  if (!/^https?:\/\//i.test(value)) throw new Error('Expected an absolute HTTP(S) URL')
  new URL(value)
  return value
}

async function main() {
  const valid = {
    'HTTPS catalog': 'https://example.com/catalog/casa-almendro',
    'HTTP URL': 'http://example.com/menu',
    'Query and fragment': 'https://example.com/menu?utm_source=qr&mesa=4#bebidas',
    'Percent-encoded URL': 'https://example.com/men%C3%BA?q=caf%C3%A9%20de%20olla',
    'Unicode URL': 'https://example.com/menú?q=café',
    'Long query': 'https://example.com/menu?ref=' + 'abc123'.repeat(60),
  }
  const options = { width: 512, margin: 4, errorCorrectionLevel: 'M' }

  for (const [name, input] of Object.entries(valid)) {
    const dataUrl = await QRCode.toDataURL(validateUrl(input), options)
    assert.ok(dataUrl.startsWith('data:image/png;base64,'), name)
    const png = PNG.sync.read(Buffer.from(dataUrl.split(',')[1], 'base64'))
    assert.equal(png.width, 512, name)
    assert.equal(png.height, 512, name)
    const pixels = new Uint8ClampedArray(png.data)
    assert.equal(decode(pixels, png.width, png.height)?.data, input, name)
    console.log('PASS:', name)
  }

  for (const input of ['', 'example.com/menu', '/menu', 'https://', 'javascript:alert(1)', 'mailto:hi@example.com']) {
    assert.throws(() => validateUrl(input))
    console.log('PASS: rejected', JSON.stringify(input))
  }
  await assert.rejects(() => QRCode.toDataURL(''), /No input text/)
  console.log('PASS: encoder rejects empty input')
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
