// Find broken links/working links
const puppeteer = require("puppeteer")

const findWorkingLinks = async (url) => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()
    await page.goto(url)

    const links = await page.$$eval("a", (elements) =>
      elements.map((item) => item.href)
    )
    
    const workingLinks = []

    for (link of links) {
      const response = await page.goto(link, {
        waitUntil: "networkidle2",
        timeout: 5000,
      })

      if (response.status() >= 200 && response.status() < 300) {
        workingLinks.push(link)
      }
    }
    console.log(`Working links are: ${workingLinks}`)
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

findWorkingLinks("https://google.com")
