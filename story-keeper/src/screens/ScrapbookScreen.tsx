import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store';
import { ScreenContainer, SectionTitle } from '../components';

export default function ScrapbookScreen() {
	const stories = useAppStore((s) => Object.values(s.stories));
	const navigation = useNavigation<any>();

	return (
		<ScreenContainer>
			<SectionTitle>Scrapbook</SectionTitle>
			<FlatList
				data={stories}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<Pressable onPress={() => navigation.navigate('Story', { storyId: item.id })} style={{ paddingVertical: 12 }}>
						<View style={{ flexDirection: 'row', alignItems: 'center' }}>
							{item.coverImageUri ? (
								<Image source={{ uri: item.coverImageUri }} style={{ width: 56, height: 56, borderRadius: 8, marginRight: 12 }} />
							) : (
								<View style={{ width: 56, height: 56, borderRadius: 8, backgroundColor: '#e5e7eb', marginRight: 12 }} />
							)}
							<View style={{ flex: 1 }}>
								<Text style={{ fontWeight: '600' }}>{item.title}</Text>
								<Text style={{ color: '#6b7280' }}>{item.entries.length} entries</Text>
							</View>
						</View>
					</Pressable>
				)}
			/>
		</ScreenContainer>
	);
}