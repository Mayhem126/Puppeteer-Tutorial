//SUBMIT FORMS

const puppeteer = require("puppeteer")

const searchQuery = async (url, query) => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()
    await page.goto(url)
    //New page methods - focus, keyboard, waitForNavigation
    await page.focus('textarea[name="q"]')
    await page.keyboard.type(query)
    await page.keyboard.press("Enter")
    await page.waitForNavigation({ waitUntil: "networkidle0" })
    await page.screenshot({ path: "ep-11.png" })
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

const url = "https://google.com",
  query = "https.google.com"
searchQuery(url, query)
