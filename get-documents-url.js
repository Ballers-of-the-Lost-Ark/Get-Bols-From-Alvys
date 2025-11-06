import {sleep} from './utils.js'

export default async function getDocumentUrls(accessToken, loadNumbers){
    const urls = [];
    for (let index = 0; index < loadNumbers.length; index++) {
        await sleep(100)
        const loadNumber = loadNumbers[index];
        
        const response = await fetch(`https://integrations.alvys.com/api/p/v1/loads/${loadNumber}/documents`, {
            method: 'GET',
            headers: {
                accept: 'application/json',
                authorization: `Bearer ${accessToken}`
            },
        })

        if (!response.ok) {
            throw new Error("Http error " + response.statusText);
        }

        const json = await response.json();
        const document = json.reduce((previousDocument, currentDocument) => {
            if (currentDocument.AttachmentType != 'Invoice') return
            if(!previousDocument) return currentDocument

            return currentDocument.AttachmentSize > previousDocument.AttachmentSize ? currentDocument : previousDocument
        });

        if (!document) {
            continue
        }
        
        urls.push({url: document.DownloadUrl, loadNumber})
    }
    
    console.log(urls)
    return urls;
}






