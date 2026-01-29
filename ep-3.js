const puppeteer = require("puppeteer")

const run = async () => {
  try {
    const browser = await puppeteer.launch({ headless: true })
    const page = await browser.newPage()
    await page.goto("https://pptr.dev/category/guides", {
      timeout: 0,
    })

    const title = await page.title()
    console.log(title)

    const h1 = await page.$eval("p", (element) => element.textContent)
    console.log(h1)

    await page.screenshot({ path: "yahoo.png" })

    await page.pdf({ path: "yahoo.pdf", format: "A4" })
    await browser.close()
  } catch (err) {
    console.log(err)
  }
}

run()
