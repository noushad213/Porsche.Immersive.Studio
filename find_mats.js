const fs = require('fs');

const buffer = fs.readFileSync('./frontend/public/models/2019_porsche_911_gt2_rs_clubsport.glb');

// The first 12 bytes are the GLB header
const magic = buffer.readUInt32LE(0);
const version = buffer.readUInt32LE(4);
const length = buffer.readUInt32LE(8);

// The next 8 bytes are the chunk header
const chunkLength = buffer.readUInt32LE(12);
const chunkType = buffer.readUInt32LE(16);

// The JSON chunk starts at byte 20
const jsonString = buffer.toString('utf8', 20, 20 + chunkLength);
const gltf = JSON.parse(jsonString);

if (gltf.materials) {
    const materialNames = gltf.materials.map(m => m.name);
    materialNames.forEach(n => console.log(n));
} else {
    console.log("No materials found in the JSON chunk.");
}
