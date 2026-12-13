const http = require('http');
const { readFileSync } = require('fs');

const homePage = readFileSync('./nav-app/nav-bar.html');
const homeStyle = readFileSync('./nav-app/nav-bar.css');

const aboutPage = readFileSync('./about-app/about-part.html');
const aboutStyle = readFileSync('./about-app/about-part.css');

const server = http.createServer((req, res) => {
    console.log(req.url);
    if (req.url === "/") {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write(homePage);
        res.statusMessage = "Everything is Good";
        res.end();
    }
    else if (req.url === "/nav-bar.css") {
        res.writeHead(200, { 'content-type': 'text/css' });
        res.write(homeStyle);
        res.end();
    }

    else if (req.url === "/about") {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write(aboutPage);
        res.end();
    }
    else if (req.url === "/about-part.css") {
        res.writeHead(200, { 'content-type': 'text/css' });
        res.write(aboutStyle);
        res.end();
    }
    else {
        res.statusCode = 404;
        res.statusMessage = "NOTHING is Good";
        res.end("Page Not Found");
    }

})

server.listen(5000, () => {
    console.log("Server is working at http://localhost:5000 ");
});
server.on("error", (err) => {
    console.log("Server is not working:", err.message);
});


// Common Content-Types


// Content-Type	            Use

// text/html	           HTML code
// text/plain	           Simple text
// text/css	               CSS file
// text/javascript	       JavaScript code
// application/json	       JSON data
// application/xml	       XML data
// image/png	           PNG image
// image/jpeg              JPEG image
// image/svg+xml	       SVG image
// image/gif	           GIF image
// application/pdf         PDF file
// application/zip	       ZIP file
// audio/mpeg	           MP3 audio
// video/mp4	           MP4 video