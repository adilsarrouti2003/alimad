import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function describeImage(filename) {
  const filePath = path.join(process.cwd(), filename);
  if (!fs.existsSync(filePath)) {
    return `File ${filename} does not exist.`;
  }
  
  const stats = fs.statSync(filePath);
  if (stats.size === 0) {
    return `File ${filename} is empty (0 bytes).`;
  }

  const imageBuffer = fs.readFileSync(filePath);
  const base64Image = imageBuffer.toString('base64');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          inlineData: {
            data: base64Image,
            mimeType: 'image/jpeg'
          }
        },
        'Describe this image, especially if it relates to industrial refrigeration trucks, plywood box panels, steel frameworks, or pre-fab cabins, or recruitment. Keep it very short (1 sentence).'
      ]
    });
    return `=== DESC FOR ${filename} ===\n${response.text}\n`;
  } catch (err) {
    return `Error describing ${filename}: ${err.message}\n`;
  }
}

async function main() {
  let output = '';
  output += await describeImage('432214178_404765072294096_414948806606507805_n.jpg');
  output += '\n';
  output += await describeImage('480802920_624653616971906_4417291257025787532_n.jpg');
  
  fs.writeFileSync(path.join(process.cwd(), 'image_descriptions.txt'), output);
  console.log('Done!');
}

main();
