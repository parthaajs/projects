import { useMemo } from 'react';
import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { Audio } from 'expo-av';
import { useAppStore } from '../store';
import { ScreenContainer, SectionTitle } from '../components';

export default function StoryScreen() {
	const route = useRoute<any>();
	const { storyId } = route.params || {};
	const story = useAppStore((s) => s.stories[storyId]);
	const updateEntry = useAppStore((s) => s.updateEntry);
	const setCoverImage = useAppStore((s) => s.setCoverImage);
	const entries = useMemo(() => story?.entries ?? [], [story]);

	if (!story) return (
		<ScreenContainer>
			<Text>Story not found</Text>
		</ScreenContainer>
	);

	return (
		<ScreenContainer>
			<SectionTitle>{story.title}</SectionTitle>
			<View style={{ height: 8 }} />
			<Pressable
				onPress={async () => {
					const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
					if (!res.canceled) {
						setCoverImage(storyId, res.assets?.[0]?.uri);
					}
				}}
				style={{ marginBottom: 8 }}
			>
				{story.coverImageUri ? (
					<Image source={{ uri: story.coverImageUri }} style={{ width: '100%', height: 160, borderRadius: 8 }} />
				) : (
					<View style={{ width: '100%', height: 160, borderRadius: 8, backgroundColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' }}>
						<Text>Add cover image</Text>
					</View>
				)}
			</Pressable>
			<FlatList
				data={entries}
				keyExtractor={(e) => e.id}
				renderItem={({ item }) => (
					<View style={{ paddingVertical: 12 }}>
						<Text style={{ fontWeight: '600', marginBottom: 6 }}>{item.question}</Text>
						<View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
							<Pressable
								onPress={async () => {
									const sound = new Audio.Sound();
									await sound.loadAsync({ uri: item.audioUri });
									await sound.playAsync();
								}}
								style={{ paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#e5e7eb', borderRadius: 6, marginRight: 12 }}
							>
								<Text>Play</Text>
							</Pressable>
							<Pressable
								onPress={async () => {
									const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsMultipleSelection: true });
									if (!res.canceled) {
										const uris = res.assets?.map((a) => a.uri) ?? [];
										const next = [...(item.imageUris ?? []), ...uris];
										updateEntry(storyId, item.id, { imageUris: next });
									}
								}}
								style={{ paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#e5e7eb', borderRadius: 6 }}
							>
								<Text>Add photos</Text>
							</Pressable>
						</View>
						{item.transcript ? <Text style={{ color: '#374151' }}>{item.transcript}</Text> : <Text style={{ color: '#9ca3af' }}>No transcript</Text>}
						{(item.imageUris ?? []).length > 0 && (
							<FlatList
								horizontal
								data={item.imageUris}
								keyExtractor={(u) => u}
								renderItem={({ item: uri }) => (
									<Image source={{ uri }} style={{ width: 84, height: 84, borderRadius: 8, marginRight: 8, marginTop: 8 }} />
								)}
							/>
						)}
					</View>
				)}
			/>
		</ScreenContainer>
	);
}