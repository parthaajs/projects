import { useState } from 'react';
import { View, TextInput, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store';
import { RelationshipCategory } from '../types';
import { ScreenContainer, SectionTitle, PrimaryButton } from '../components';

export default function HomeScreen() {
	const [title, setTitle] = useState('My Family Story');
	const [category, setCategory] = useState<RelationshipCategory>('parents');
	const navigation = useNavigation<any>();
	const createStory = useAppStore((s) => s.createStory);

	const cats = ['parents', 'veterans', 'immigrants'] as RelationshipCategory[];

	return (
		<ScreenContainer>
			<SectionTitle>Start a new story</SectionTitle>
			<TextInput
				value={title}
				onChangeText={setTitle}
				placeholder="Story title"
				style={{ borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, marginBottom: 12 }}
			/>
			<View style={{ flexDirection: 'row', marginBottom: 12 }}>
				{cats.map((c, idx) => (
					<Pressable
						key={c}
						onPress={() => setCategory(c)}
						style={{
							paddingVertical: 8,
							paddingHorizontal: 12,
							borderRadius: 6,
							backgroundColor: category === c ? '#111827' : '#e5e7eb',
							marginRight: idx < cats.length - 1 ? 8 : 0,
						}}
					>
						<Text style={{ color: category === c ? 'white' : '#111827' }}>{c}</Text>
					</Pressable>
				))}
			</View>
			<PrimaryButton
				title="Create story and start session"
				onPress={() => {
					const id = createStory(title.trim() || 'Untitled Story', category);
					navigation.navigate('Session', { storyId: id });
				}}
			/>
		</ScreenContainer>
	);
}