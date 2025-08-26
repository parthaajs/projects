import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import dayjs from 'dayjs';
import { Story, StoryEntry, RelationshipCategory } from './types';

export interface AppSettings {
	voiceRate: number; // 0-1
	voicePitch: number; // 0-2
}

interface AppState {
	stories: Record<string, Story>;
	settings: AppSettings;
	createStory: (title: string, category: RelationshipCategory) => string;
	addEntry: (storyId: string, entry: Omit<StoryEntry, 'id' | 'createdAt'>) => string;
	updateEntry: (storyId: string, entryId: string, patch: Partial<StoryEntry>) => void;
	setCoverImage: (storyId: string, uri?: string) => void;
	deleteStory: (storyId: string) => void;
	setSettings: (settings: Partial<AppSettings>) => void;
}

const generateId = () => Math.random().toString(36).slice(2, 10);

export const useAppStore = create<AppState>()(
	persist(
		(set, get) => ({
			stories: {},
			settings: { voiceRate: 0.95, voicePitch: 1.0 },
			createStory: (title, category) => {
				const id = generateId();
				const story: Story = {
					id,
					title,
					category,
					entries: [],
					createdAt: dayjs().toISOString(),
				};
				set((s) => ({ stories: { ...s.stories, [id]: story } }));
				return id;
			},
			addEntry: (storyId, entry) => {
				const id = generateId();
				const newEntry: StoryEntry = { ...entry, id, createdAt: dayjs().toISOString() };
				set((s) => {
					const story = s.stories[storyId];
					if (!story) return {} as any;
					return {
						stories: {
							...s.stories,
							[storyId]: { ...story, entries: [newEntry, ...story.entries] },
						},
					};
				});
				return id;
			},
			updateEntry: (storyId, entryId, patch) => {
				set((s) => {
					const story = s.stories[storyId];
					if (!story) return {} as any;
					return {
						stories: {
							...s.stories,
							[storyId]: {
								...story,
								entries: story.entries.map((e) => (e.id === entryId ? { ...e, ...patch } : e)),
							},
						},
					};
				});
			},
			setCoverImage: (storyId, uri) => {
				set((s) => {
					const story = s.stories[storyId];
					if (!story) return {} as any;
					return { stories: { ...s.stories, [storyId]: { ...story, coverImageUri: uri } } };
				});
			},
			deleteStory: (storyId) => {
				set((s) => {
					const { [storyId]: _, ...rest } = s.stories;
					return { stories: rest } as any;
				});
			},
			setSettings: (settings) => set((s) => ({ settings: { ...s.settings, ...settings } })),
		}),
		{
			name: 'story-keeper-store',
			storage: createJSONStorage(() => AsyncStorage),
		}
	)
);