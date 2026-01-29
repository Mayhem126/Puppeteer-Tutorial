const puppeteer = require("puppeteer")
const fs = require('fs')

const run = async () => {
  try {
    const browser = await puppeteer.launch({
      headless: false,
      defaultViewport: { width: 1920, height: 1080 },
    })
    const page = await browser.newPage()
    await page.goto("https://yahoo.com")

    const meta = await page.$$eval("meta", (items) => {
      return items.map((item) => ({
        name: item.name,
      }))
    })

    const metaDesc = await page.$eval('meta[name="description"]', (item) => item.textContent)
    const descriptions = meta.filter((item) => item.name == "description")
    const keywords = meta.filter((item) => item.name == "keywords")

    const links = await page.$$eval("a", (items) => {
      return items.map((item) => ({
        link: item.href,
        text: item.textContent
      }))
    })

    const images = await page.$$eval("img", (items) => {
      return items.map((item) => ({
        alt: item.alt,
        src: item.src,
      }))
    })

    const linkCount = links.length
    const imageCount = images.length

    const output = JSON.stringify({
      descriptions,
      keywords,
      metaDesc,
    //   links,
    //   images,
      linkCount,
      imageCount,
    })

    fs.writeFileSync("output.json", output)

    console.log(output)
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

run()
