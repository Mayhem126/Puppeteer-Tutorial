// setUserAgent and setviewPort

const puppeteer = require('puppeteer')

const run = async () => {
    try {
        const browser = await puppeteer.launch({headless:false})
        const page = await browser.newPage()

        // await page.setUserAgent()
        await page.setViewport({width:2080, height:1080})    

        await page.goto("https://google.com")
        await page.waitForNavigation({waitUntil:'networkidle2'})

        await browser.close()
    } catch (error) {
        console.log(error)
    }
}

run()