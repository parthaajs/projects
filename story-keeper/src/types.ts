export type RelationshipCategory = 'parents' | 'veterans' | 'immigrants';

export interface StoryEntry {
	id: string;
	question: string;
	audioUri: string;
	durationMs: number;
	transcript?: string;
	imageUris?: string[];
	createdAt: string; // ISO string
}

export interface Story {
	id: string;
	title: string;
	category: RelationshipCategory;
	coverImageUri?: string;
	entries: StoryEntry[];
	createdAt: string; // ISO string
}