const puppeteer = require('puppeteer')
const fs = require('fs')

const getSourceCode = async (url, filePath) => {
    try {
        const browser = await puppeteer.launch()
        const page = await browser.newPage()
        await page.goto(url)

        const content = await page.content()
        fs.writeFileSync(filePath, content)
        await browser.close()
    } catch (error) {
        console.log(`Unable to get source code: ${error.message}`)
    }
}

getSourceCode("https://google.com", "google.html")