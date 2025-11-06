import dotenv from 'dotenv'

dotenv.config()

export default async function auth(){
    const response = await fetch('https://auth.alvys.com/oauth/token', {
        method: 'POST',
        headers: {
            accept: 'application/json',
            "Content-Type": 'application/json',
        },
        body: JSON.stringify({
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET,
            grant_type: "client_credentials",
            audience: "https://api.alvys.com/public/"
        })
    });

    if (!response.ok) {
        throw new Error("Http error " + response.statusText);
    }

    const json = await response.json();
    const accessToken = json?.access_token
    if (!accessToken) {
        throw new Error("Access not found");
    }

    return accessToken
}