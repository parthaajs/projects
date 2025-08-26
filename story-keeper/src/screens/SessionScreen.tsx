import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';
import { useRoute } from '@react-navigation/native';
import { Audio } from 'expo-av';
import { questionBank } from '../questions';
import { useAppStore } from '../store';
import { PrimaryButton, ScreenContainer, SectionTitle } from '../components';
import { startHighQualityRecording, stopAndSaveRecording, transcribeAudioStub } from '../audio';

export default function SessionScreen() {
	const route = useRoute<any>();
	const { storyId } = route.params || {};
	const story = useAppStore((s) => s.stories[storyId]);
	const addEntry = useAppStore((s) => s.addEntry);
	const settings = useAppStore((s) => s.settings);
	const [qIndex, setQIndex] = useState(0);
	const [isSpeaking, setIsSpeaking] = useState(false);
	const [isRecording, setIsRecording] = useState(false);
	const recordingRef = useRef<Audio.Recording | null>(null);

	const questions = useMemo(() => (story ? questionBank[story.category] : []), [story]);
	const currentQuestion = questions[qIndex]?.text ?? '';

	useEffect(() => {
		if (!currentQuestion) return;
		Speech.speak(currentQuestion, {
			rate: settings.voiceRate,
			pitch: settings.voicePitch,
			onStart: () => setIsSpeaking(true),
			onDone: () => setIsSpeaking(false),
		});
	}, [qIndex, currentQuestion, settings.voiceRate, settings.voicePitch]);

	if (!story) return (
		<ScreenContainer>
			<Text>Story not found</Text>
		</ScreenContainer>
	);

	return (
		<ScreenContainer>
			<SectionTitle>{currentQuestion || 'No more questions'}</SectionTitle>
			<View style={{ height: 16 }} />
			<View style={{ flexDirection: 'row' }}>
				<View style={{ marginRight: 12 }}>
					<PrimaryButton
						title={isRecording ? 'Stop' : 'Record answer'}
						onPress={async () => {
							if (isRecording) {
								try {
									if (!recordingRef.current) return;
									const result = await stopAndSaveRecording(recordingRef.current);
									const entryId = addEntry(storyId, {
										question: currentQuestion,
										audioUri: result.uri,
										durationMs: 0,
									});
									// Transcribe (stub)
									const transcript = await transcribeAudioStub(result.uri);
									// Persist transcript if any
									if (transcript) {
										useAppStore.getState().updateEntry(storyId, entryId, { transcript });
									}
								} finally {
									setIsRecording(false);
									recordingRef.current = null;
								}
							} else {
								await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
								recordingRef.current = await startHighQualityRecording();
								setIsRecording(true);
							}
						}}
					/>
				</View>
				<PrimaryButton
					title="Next question"
					disabled={qIndex >= questions.length - 1}
					onPress={() => setQIndex((i) => Math.min(i + 1, questions.length - 1))}
				/>
			</View>
		</ScreenContainer>
	);
}