// Disable JS

const puppeteer = require("puppeteer")

const disableJS = async (url) => {
  try {
    const browser = await puppeteer.launch()
    const page = await browser.newPage()
    await page.setJavaScriptEnabled(false)
    await page.goto(url)
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

disableJS("https://google.com")
