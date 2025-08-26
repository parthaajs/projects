import { useState } from 'react';
import { Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { ScreenContainer, SectionTitle } from '../components';
import { useAppStore } from '../store';

export default function SettingsScreen() {
	const settings = useAppStore((s) => s.settings);
	const setSettings = useAppStore((s) => s.setSettings);
	const [rate, setRate] = useState(settings.voiceRate);
	const [pitch, setPitch] = useState(settings.voicePitch);

	return (
		<ScreenContainer>
			<SectionTitle>Voice</SectionTitle>
			<View style={{ marginBottom: 12 }}>
				<Text>Rate: {rate.toFixed(2)}</Text>
				<Slider
					value={rate}
					minimumValue={0.5}
					maximumValue={1.5}
					step={0.01}
					onValueChange={setRate}
					onSlidingComplete={(v: number) => setSettings({ voiceRate: v })}
				/>
			</View>
			<View style={{ marginBottom: 12 }}>
				<Text>Pitch: {pitch.toFixed(2)}</Text>
				<Slider
					value={pitch}
					minimumValue={0.5}
					maximumValue={1.5}
					step={0.01}
					onValueChange={setPitch}
					onSlidingComplete={(v: number) => setSettings({ voicePitch: v })}
				/>
			</View>
		</ScreenContainer>
	);
}