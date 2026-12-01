export type Format = 'pdf' | 'docx' | 'txt';
export type Section = { id: string; title: string; text: string; page?: number };
export type DocumentRecord = { id: string; name: string; uri: string; format: Format; pageCount?: number; page: number; sentence: number; sections: Section[]; createdAt: number; updatedAt: number };
