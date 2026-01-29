const puppeteer = require('puppeteer')

const run = async () => {
    try {
        const browser = await puppeteer.launch()
        const page = await browser.newPage()
        await page.goto('https://pptr.dev/category/guides')

        const headings = await page.$$eval('h1', (elements) => {
            return elements.map((element) => ({
                text: element.textContent
            }))
        })
        const headingsLength = headings.length

        const output = JSON.stringify({
            length: headingsLength,
            headings
        })

        console.log(output)
        await browser.close()
    } catch (error) {
        console.log(error)
    }
}

run()