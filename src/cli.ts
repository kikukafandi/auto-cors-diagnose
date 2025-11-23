import { diagnoseCors } from "./core/diagnoseCors";

const [, , url] = process.argv;

if (!url) {
    console.log("Usage: auto-cors-diagnose <url>");
    process.exit(1);
}

console.log("Running CORS diagnosis...\n");

diagnoseCors(url)
    .then(result => {
        console.log(JSON.stringify(result, null, 2));
    })
    .catch(err => {
        console.error("Error:", err.message);
    });
