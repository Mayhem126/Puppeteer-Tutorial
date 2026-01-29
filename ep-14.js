//Emulate mobile device

const puppeteer = require("puppeteer")
const device = puppeteer.KnownDevices["iPhone 15 landscape"]

;(async () => {
  try {
    const browser = await puppeteer.launch()
    const page = await browser.newPage()
    await page.emulate(device)
    await page.goto("https://google.com")
    await page.screenshot({ path: "iphone 15 ep -14.png" })
    await browser.close()
  } catch (error) {
    console.log(error)
  }
})()
