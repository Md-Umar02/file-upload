import imageCompression from "browser-image-compression";
import { useState } from "react";

function App() {
  const [files, setFiles] = useState([]);
  const [compressedFiles, setCompressedFiles] = useState([]);

  async function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files);

    setFiles(selectedFiles);

    const compressed = [];

    for (const file of selectedFiles) {
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1000,
      });

      compressed.push(compressedFile);
    }

    setCompressedFiles(compressed);
  }

  return (
    <>
      <input
        type="file"
        multiple
        onChange={handleFileChange}
      />

      <h2>Original Files</h2>

      {files.map((file) => (
        <div key={file.name}>
          <p>Name: {file.name}</p>
          <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
          <p>Type: {file.type}</p>
          <hr />
        </div>
      ))}

      <h2>Compressed Files</h2>

      {compressedFiles.map((file) => (
        <div key={file.name}>
          <p>Name: {file.name}</p>
          <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
          <p>Type: {file.type}</p>
          <hr />
        </div>
      ))}
    </>
  );
}

export default App;