import * as FileSystem from 'expo-file-system';
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';

export async function configureAudioForRecording() {
	await Audio.setAudioModeAsync({
		allowsRecordingIOS: true,
		interruptionModeIOS: InterruptionModeIOS.DoNotMix,
		interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
		playsInSilentModeIOS: true,
		shouldDuckAndroid: true,
		staysActiveInBackground: false,
		playThroughEarpieceAndroid: false,
	});
}

export async function startHighQualityRecording() {
	await configureAudioForRecording();
	const recording = new Audio.Recording();
	await recording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
	await recording.startAsync();
	return recording;
}

export async function stopAndSaveRecording(recording: Audio.Recording) {
	try {
		await recording.stopAndUnloadAsync();
		const uri = recording.getURI();
		if (!uri) throw new Error('No recording URI');
		await FileSystem.getInfoAsync(uri);
		return { uri };
	} finally {
		recording && recording._cleanupForUnloadedRecorder();
	}
}

export async function transcribeAudioStub(fileUri: string): Promise<string> {
	// Placeholder: swap with real service; return empty string for now
	return '';
}