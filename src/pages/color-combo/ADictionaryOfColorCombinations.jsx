import React from 'react';
import COLORS from './colors.json';

function ADictionaryOfColorCombinations() {
  const COLOR_COMBINATIONS = {};

  // build combo map
  COLORS.colors.forEach((color) => {
    color.combinations.forEach((combination) => {
      if (!COLOR_COMBINATIONS[combination]) {
        COLOR_COMBINATIONS[combination] = [];
      }

      // append color to combo
      COLOR_COMBINATIONS[combination] = [
        ...COLOR_COMBINATIONS[combination],
        {
          index: color.index,
          name: color.name,
          hex: color.hex,
          slug: color.slug,
        },
      ];
    });
  });
  return (
    <div className="a-dictionary-of-color-combinations">
      <h1>
        <a href="https://sanzo-wada.dmbk.io/" target="_blank" rel="noreferrer">
          A Dictionary of Color Combinations
        </a>
      </h1>
      <ol>
        {
          Object.keys(COLOR_COMBINATIONS).map((comboNumber) => (
            <li key={`combination_${comboNumber}`} style={{ margin: '2.5px 0' }}>
              {COLOR_COMBINATIONS[comboNumber].map((color) => (
                <div style={{ display: 'grid', gridTemplateColumns: '2em 16em auto', columnGap: '0.5em' }}>
                  <span style={{ background: color.hex }} title={`${color.name}: ${color.hex}`} />
                  <span>{color.name}</span>
                  <span>{color.hex}</span>
                </div>
              ))}
            </li>
          ))
        }
      </ol>
    </div>
  );
}

export default ADictionaryOfColorCombinations;
