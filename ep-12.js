//Intercept Request
const puppeteer = require("puppeteer")

const interceptRequest = async (url) => {
  try {
    const browser = await puppeteer.launch({ headless: false })
    const page = await browser.newPage()

    //New page methods - setRequestInterception, on
    //interceptedRequest methods - url().endswith(), abort, headers, continue
    page.setRequestInterception(true)
    page.on("request", (interceptedRequest) => {
      if (interceptedRequest.url().endsWith(".png")) {
        interceptedRequest.abort()
        console.log(`Aborted request`)
      } else {
        interceptedRequest.headers({secretKey: "mySecret"})
        interceptedRequest.continue()
        console.log(`Request intercepted`)
      }
    })

    await page.goto(url)
    await page.screenshot("ep-12.png")
    await browser.close()
  } catch (error) {
    console.log(error)
  }
}

const url = "https://pptr.dev/category/introduction"
interceptRequest(url)
