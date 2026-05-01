export type ParsedPage = {
  pageNumber: number;
  text: string;
};

export async function parsePdfIntoPages(_file: File): Promise<ParsedPage[]> {
  return [
    {
      pageNumber: 1,
      text: "PDF parsing is not wired yet. Replace this stub with pdf-parse or a server-side parser."
    }
  ];
}
