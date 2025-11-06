import fs from 'fs'
import path from 'path'
import https from 'https'
import {sleep} from './utils.js'

const TRUCK = 'truck 7'
export default async function downloadDocuments(urls) {
    for (let index = 0; index < urls.length; index++) {
        await sleep(100)
        const url = urls[index];
        
        const fileName = path.basename(`${url.loadNumber}.pdf`); 
        const destinationPath = `./documents/${TRUCK}/${fileName}` 
        const fileStream = fs.createWriteStream(destinationPath);

        https.get(url.url, (response) => {
            if (response.statusCode !== 200) {
                console.error(`Download failed with status code: ${response.statusCode}`);
                fileStream.close();
                fs.unlink(destinationPath, () => {}); // Delete the incomplete file
                return;
            }

            response.pipe(fileStream);

            fileStream.on('finish', () => {
                console.log(`File downloaded successfully to: ${destinationPath}`);
                fileStream.close();
            });

            fileStream.on('error', (err) => {
                console.error('Error writing to file:', err);
                fileStream.close();
                fs.unlink(destinationPath, () => {}); // Delete the incomplete file
            });
        }).on('error', (err) => {
            console.error('Error during HTTP request:', err);
        });


    }
}








