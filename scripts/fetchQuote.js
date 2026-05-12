import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputPath = path.join(__dirname, '..', 'src', 'data', 'quote.generated.json');

const fetchQuote = async () => {
  try {
    const response = await axios.get('https://zenquotes.io/api/random', {
      timeout: 10000,
    });

    const [quote] = response.data;
    const payload = {
      quote: quote.q,
      author: quote.a,
      attributionLabel: 'ZenQuotes API',
      attributionUrl: 'https://zenquotes.io/',
      fetchedAt: new Date().toISOString(),
    };

    await writeFile(outputPath, JSON.stringify(payload, null, 2));
    console.log('Generated src/data/quote.generated.json');
    console.log(payload);
  } catch (error) {
    console.error('Error fetching quote:', error.message);
    process.exitCode = 1;
  }
};

fetchQuote();
