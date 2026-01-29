const puppeteer = require("puppeteer")

const generateScreenshot = async (url, path) => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()
    await page.goto(url)

    await page.screenshot({ path: path })
    await browser.close()
  } catch (error) {
    console.log(`Unable to take ss: ${error.message}`)
  }
}

generateScreenshot("https:google.com", "yahooss.jpeg")
