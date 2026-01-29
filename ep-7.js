const puppeteer = require("puppeteer")

const run = async () => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()
    await page.goto("https://pptr.dev/category/guides")

    await page.pdf({ path: "ep-7.pdf", format: "A4" })
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

run()
