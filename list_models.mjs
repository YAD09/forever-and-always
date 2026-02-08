import https from 'https';

const apiKey = 'AIzaSyDfa2_v5ef3ELytFZ2OMfa1RO9CTAhfD-M';
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.models) {
                console.log("Available Models:");
                json.models.forEach(m => console.log(m.name));
            } else {
                console.log("No models field:", data);
            }
        } catch (e) {
            console.log("Error parsing JSON:", data);
        }
    });
}).on('error', (err) => {
    console.error(err);
});
