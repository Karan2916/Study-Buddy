
// This assumes pdfjsLib is available globally from the CDN script in index.html
declare const pdfjsLib: any;

export interface PageContent {
    pageNumber: number;
    textContent: string;
}

/**
 * Extracts text content from each page of a PDF file.
 * @param file The PDF file to process.
 * @returns A promise that resolves to an array of PageContent objects.
 */
