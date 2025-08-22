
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
export const extractTextFromPdf = async (file: File): Promise<PageContent[]> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const numPages = pdf.numPages;
    const pagesContent: PageContent[] = [];

    for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        pagesContent.push({
            pageNumber: i,
            textContent: pageText,
        });
    }

    return pagesContent;
};
