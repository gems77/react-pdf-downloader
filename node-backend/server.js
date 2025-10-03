const express = require ("express");
const cors = require ("cors");
const path = require ("path");
const ejs = require ("ejs");
const puppeteer = require ("puppeteer");
const { argv } = require("process");

const PORT = 8000;
const app = express();
app.use(cors());

//Generate PDF

app.get("/generate-pdf", async(req, res) => {
    const users = [
        {name: "John Doe",  email:"johndoe@gmail.com"},
        {name: "Poutine Vladmir",  email:"poutinevladmir@gmail.com"}

    ];

    const html  = await ejs.renderFile(path.join(__dirname, "pdf.ejs"), {users});

    const browser = await puppeteer.launch({
        headless: 'new',
        args:['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();

    await page.setContent(html,{waitUntil: 'networkidle0'});

    const pdfBuffer = await page.pdf({format: 'A4'});

    browser.close();

    res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="users.pdf"'
    });
     
    res.send(pdfBuffer);

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);

});

