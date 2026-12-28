/* eslint-disable no-undef */
/* eslint-disable no-multi-assign */
import React, { useEffect, useRef, useState } from 'react';
import './ImageBorder.css';

const FULL_HEIGHT = 1;
const FULL_HEIGHT_101 = 1.01;
const FULL_HEIGHT_102 = 1.02;
const FULL_HEIGHT_103 = 1.03;
const FULL_HEIGHT_105 = 1.05;
const FULL_HEIGHT_125 = 1.25;
const DEFAULT_FILL_STYLE = 'white';
const FILL_STYLE_BLACK = 'black';
const aspectRatios = [
  { value: 0, label: 'Original' },
  { value: 1, label: '1:1' },
  { value: 2, label: '3:2' },
  { value: 3, label: '2:3' },
  { value: 4, label: '5:4' },
  { value: 5, label: '4:5' },
];

const getCanvasWidthHeight = (width, height, aspectRatio, borderRatio) => {
  let canvasWidth = width;
  let canvasHeight = height;

  switch (aspectRatio) {
    case 0: // Original
      canvasWidth = width;
      canvasHeight = height;
      break;
    case 1: // Squared
      canvasWidth = canvasHeight = Math.max(width, height);
      break;
    case 2: // 3:2
      {
        const targetRatio = 3 / 2;
        const currentRatio = width / height;
        if (currentRatio < targetRatio) {
          // Image is taller or more square than 3:2, adjust width
          canvasWidth = Math.round(height * targetRatio);
          canvasHeight = height;
        } else {
          // Image is wider than 3:2, adjust height
          canvasWidth = width;
          canvasHeight = Math.round(width / targetRatio);
        }
      }
      break;
    case 3: // 2:3
      {
        const targetRatio = 2 / 3;
        const currentRatio = width / height;
        if (currentRatio < targetRatio) {
          canvasWidth = Math.round(height * targetRatio);
          canvasHeight = height;
        } else {
          canvasWidth = width;
          canvasHeight = Math.round(width / targetRatio);
        }
      }
      break;
    case 4: // 5:4
      {
        const targetRatio = 5 / 4;
        const currentRatio = width / height;
        if (currentRatio < targetRatio) {
          canvasWidth = Math.round(height * targetRatio);
          canvasHeight = height;
        } else {
          canvasWidth = width;
          canvasHeight = Math.round(width / targetRatio);
        }
      }
      break;
    case 5: // 4:5
      {
        const targetRatio = 4 / 5;
        const currentRatio = width / height;
        if (currentRatio < targetRatio) {
          canvasWidth = Math.round(height * targetRatio);
          canvasHeight = height;
        } else {
          canvasWidth = width;
          canvasHeight = Math.round(width / targetRatio);
        }
      }
      break;
    default:
      canvasWidth = width;
      canvasHeight = height;
  }

  // ensure border width and height are the same
  const borderSize = Math.max(canvasWidth * borderRatio - canvasWidth, canvasHeight * borderRatio - canvasHeight);

  return [canvasWidth + borderSize, canvasHeight + borderSize];
};

function ImageBorder() {
  const canvasRef = useRef(null);
  const [aspectRatio, setAspectRatio] = useState(0);
  const [image, setImage] = useState(null);
  const [borderRatio, setBorderRatio] = useState(FULL_HEIGHT);
  const [customBorderRatio, setCustomBorderRatio] = useState(0);
  const [useCustomBorderRatio, setUseCustomBorderRatio] = useState(false);
  const [fillStyle, setFillStyle] = useState(DEFAULT_FILL_STYLE);

  const handleFileChange = (event) => {
    // Get the file from the input element
    const file = event.target.files[0];

    // Create a FileReader object
    const reader = new FileReader();

    // Set the onload event handler
    reader.onload = (e) => {
      // Set the image data as the src attribute of the Image object
      setImage(e.target.result);
    };

    // Read the file as a data URI
    reader.readAsDataURL(file);
  };

  const handleSave = (fractionOfSizeToSave = 1) => async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const quality = fractionOfSizeToSave >= 0 && fractionOfSizeToSave <= 1 ? fractionOfSizeToSave : 1;
    const fileName = 'image.jpg';

    // 1. Accurate iOS & iPadOS detection (iPadOS reports as "Macintosh" with touch points)
    const isIOS = typeof navigator !== 'undefined' && (/iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

    // Helper to safely convert canvas to Blob
    const getCanvasBlob = () => new Promise((resolve) => {
      try {
        canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
      } catch (e) {
        console.error('Canvas is likely tainted by cross-origin resources:', e);
        resolve(null);
      }
    });

    const blob = await getCanvasBlob();
    if (!blob) {
      alert('Could not export image. Check if canvas images meet CORS rules.');
      return;
    }

    // 2. iOS / iPadOS Path: Web Share API
    // Triggers the iOS system sheet -> "Save to Photos" / "Save to Files"
    if (isIOS) {
      const file = new File([blob], fileName, { type: 'image/jpeg' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: 'Save Image',
          });
          return; // Successfully presented share sheet
        } catch (err) {
          if (err.name === 'AbortError') return; // User closed share sheet intentionally
        }
      }

      // iOS Fallback: Open image blob directly so user can long-press "Save to Photos"
      const blobURL = URL.createObjectURL(blob);
      window.location.href = blobURL;
      return;
    }

    // 3. Desktop / Android Path: standard invisible <a> click
    const blobURL = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobURL;
    link.download = fileName;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(blobURL), 2000);
  };

  const handleToggleUseCustomBorderRatio = (e) => {
    const { checked } = e.target;
    setUseCustomBorderRatio(checked);
    if (checked) {
      setBorderRatio(customBorderRatio);
    }
  };

  const handlePaddingRatioSelect = (e) => {
    setBorderRatio(parseFloat(e.target.value, 10));
  };

  const handlePaddingRatioInput = (e) => {
    const value = parseFloat(e.target.value, 10);
    if (value >= 0) {
      setCustomBorderRatio(value);
      setBorderRatio(value / 100.0 + 1.0);
    }
  };

  const handleFillStyleSelect = (e) => {
    setFillStyle(e.target.value);
  };

  useEffect(() => {
    // Get the canvas and context
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Load the image
    const img = new Image();
    img.src = image;
    img.onload = () => {
      // Get the size of the image
      const { width, height } = img;

      const [canvasWidth, canvasHeight] = getCanvasWidthHeight(width, height, aspectRatio, borderRatio);
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = fillStyle;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Calculate the position of the image
      const x = (canvas.width - width) / 2;
      const y = (canvas.height - height) / 2;

      // Draw the image onto the canvas
      ctx.drawImage(img, x, y);
    };
  }, [image, borderRatio, fillStyle, aspectRatio]);

  return (
    <>
      <h3>Save image with border</h3>
      <input type="file" onChange={handleFileChange} />
      <div>

        <hr />
        <div>
          <div>Aspect Ratio (W:H):</div>
          {aspectRatios.map((ar) => (
            <div key={ar.value} style={{ marginLeft: 8 }}>
              <input
                type="radio"
                name="aspectRatio"
                value={ar.value}
                checked={aspectRatio === ar.value}
                onChange={() => setAspectRatio(ar.value)}
              />
              {ar.label}
            </div>
          ))}
        </div>
        <hr />
        <div>
          <b>(% of image size) Border</b>
        </div>
        Use Custom Border:
        {' '}
        <input type="checkbox" checked={useCustomBorderRatio} onChange={handleToggleUseCustomBorderRatio} />
        <div hidden={useCustomBorderRatio}>
          <div>
            1%:
            {' '}
            <input type="radio" value={FULL_HEIGHT_101} onChange={handlePaddingRatioSelect} checked={borderRatio === FULL_HEIGHT_101} />
          </div>
          <div>
            2%:
            {' '}
            <input type="radio" value={FULL_HEIGHT_102} onChange={handlePaddingRatioSelect} checked={borderRatio === FULL_HEIGHT_102} />
          </div>
          <div>
            3%:
            {' '}
            <input type="radio" value={FULL_HEIGHT_103} onChange={handlePaddingRatioSelect} checked={borderRatio === FULL_HEIGHT_103} />
          </div>
          <div>
            5%:
            {' '}
            <input type="radio" value={FULL_HEIGHT_105} onChange={handlePaddingRatioSelect} checked={borderRatio === FULL_HEIGHT_105} />
          </div>
          <div>
            25%:
            {' '}
            <input type="radio" value={FULL_HEIGHT_125} onChange={handlePaddingRatioSelect} checked={borderRatio === FULL_HEIGHT_125} />
          </div>
        </div>
        <div hidden={!useCustomBorderRatio}>
          Custom %:
          {' '}
          <input disabled={!useCustomBorderRatio} type="number" value={customBorderRatio} onChange={handlePaddingRatioInput} />
        </div>
        <hr />
        <div>
          White Border:
          {' '}
          <input type="radio" value={DEFAULT_FILL_STYLE} onChange={handleFillStyleSelect} checked={fillStyle === DEFAULT_FILL_STYLE} />
        </div>
        <div>
          Black Border:
          {' '}
          <input type="radio" value={FILL_STYLE_BLACK} onChange={handleFillStyleSelect} checked={fillStyle === FILL_STYLE_BLACK} />
        </div>
        <hr />
      </div>
      <button type="button" onClick={handleSave(1)} disabled={image === null}>Save (Actual Size)</button>
      <button type="button" onClick={handleSave(0.7)} disabled={image === null}>Save (70% of Original Size)</button>
      <button type="button" onClick={handleSave(0.5)} disabled={image === null}>Save (50% of Original Size)</button>
      <canvas ref={canvasRef} className="canvas" />
    </>
  );
}

export default ImageBorder;
