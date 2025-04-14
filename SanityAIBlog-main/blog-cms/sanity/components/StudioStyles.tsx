import { createGlobalStyle } from 'styled-components';

export const StudioStyles = createGlobalStyle`
  /* Target Sanity's table cells */
  [class*="Table_cell-"] {
    position: relative !important;
    transition: all 0.3s ease !important;
    max-width: 200px !important;
    z-index: 1 !important;
  }

  [class*="Table_cell-"]:hover,
  [class*="Table_cell-"]:focus-within {
    position: relative !important;
    max-width: 800px !important;
    min-width: 400px !important;
    background-color: #2a2a2a !important;
    z-index: 1000 !important;
    border-radius: 4px !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2) !important;
  }

  /* Style for the cell content */
  [class*="Table_cell-"] > div {
    transition: all 0.3s ease !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    padding: 8px !important;
  }

  /* Expanded state */
  [class*="Table_cell-"]:hover > div,
  [class*="Table_cell-"]:focus-within > div {
    white-space: normal !important;
    overflow: visible !important;
    background-color: #2a2a2a !important;
    color: #ffffff !important;
    min-height: fit-content !important;
    height: auto !important;
    word-wrap: break-word !important;
    line-height: 1.5 !important;
    font-size: 14px !important;
    max-width: none !important;
    width: auto !important;
  }

  /* Target cell text */
  [class*="Table_cell-"] span,
  [class*="Table_cell-"] p {
    transition: all 0.3s ease !important;
  }

  /* Ensure text is readable in expanded state */
  [class*="Table_cell-"]:hover span,
  [class*="Table_cell-"]:hover p,
  [class*="Table_cell-"]:focus-within span,
  [class*="Table_cell-"]:focus-within p {
    color: #ffffff !important;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2) !important;
  }

  /* Handle long content */
  [class*="Table_cell-"]:hover .cell-content,
  [class*="Table_cell-"]:focus-within .cell-content {
    max-height: none !important;
    padding: 12px !important;
    border-radius: 4px !important;
  }

  /* Ensure the expanded cell stays on top */
  [class*="Table_row-"]:hover {
    position: relative !important;
    z-index: 100 !important;
  }

  /* Make sure all text in the cell is visible */
  [class*="Table_cell-"]:hover *,
  [class*="Table_cell-"]:focus-within * {
    color: #ffffff !important;
    opacity: 1 !important;
  }
`; 