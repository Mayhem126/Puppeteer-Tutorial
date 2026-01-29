// Highlight links in a webpage
const puppeteer = require("puppeteer")

const highlightLinks = async (url) => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()
    await page.goto(url)

    await page.screenshot({path:"ep-18 before.png"})
    // new page method - evaluate
    await page.evaluate(() => {
        const links = document.querySelectorAll('a')
        links.forEach((link) => {
            link.style.backgroundColor = "yellow"
            link.style.border = "solid red 2px"
        })
    })
    await page.screenshot({path:'ep-18 after.png'})
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

highlightLinks("https://google.com")
