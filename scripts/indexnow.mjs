const SITE = 'https://autoatelier.ge'
const KEY = '3be3c45afc44b88b4ef2c19bcb16ca77'
const KEY_URL = `${SITE}/${KEY}.txt`

async function main() {
  const keyRes = await fetch(KEY_URL)
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : ''
  if (keyText !== KEY) {
    throw new Error(`Файл ключа не найден на сайте (${KEY_URL}) — сначала задеплойте`)
  }

  const paths = process.argv.slice(2)
  let urls
  if (paths.length) {
    urls = paths.map((p) => new URL(p, SITE).href)
  } else {
    const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text()
    urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: KEY_URL,
      urlList: urls,
    }),
  })

  // 200 — принято, 202 — принято, ключ ещё проверяется
  console.log(`IndexNow: ${res.status} ${res.statusText}, адресов: ${urls.length}`)
  if (!res.ok) {
    console.log(await res.text())
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(err.message)
  process.exitCode = 1
})
