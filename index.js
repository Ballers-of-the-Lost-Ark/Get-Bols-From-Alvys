import auth  from "./auth.js";
import fs from 'fs'
import csv from 'csv-parser'
import getDocumentsUrls from "./get-documents-url.js";
import downloadDocuments from "./download-documents.js";

const accessToken = await auth()

const filePath = './export.csv';
const loadNumbers = [];
// Read and parse the CSV file
fs.createReadStream(filePath)
  .pipe(csv())
  .on('data', (row) => {
    const loadNumber = row['Trip #'];
    if (!loadNumber || loadNumber == '') {
        return
    }

    loadNumbers.push(loadNumber);
  })
  .on('end', async () => {
    console.log(loadNumbers);
    const urls = await getDocumentsUrls(accessToken, loadNumbers);
    await downloadDocuments(urls);

  }).on('error', (err) => {
            console.error('Error during HTTP request:', err);
        });








