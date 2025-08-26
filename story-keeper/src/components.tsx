import { ReactNode } from 'react';
import { View, Text, Pressable } from 'react-native';

export function ScreenContainer({ children }: { children: ReactNode }) {
	return <View style={{ flex: 1, padding: 16 }}>{children}</View>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
	return <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 8 }}>{children}</Text>;
}

export function PrimaryButton({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) {
	return (
		<Pressable
			onPress={onPress}
			disabled={disabled}
			style={{
				backgroundColor: disabled ? '#ccc' : '#111827',
				paddingVertical: 12,
				paddingHorizontal: 16,
				borderRadius: 8,
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<Text style={{ color: 'white', fontWeight: '600' }}>{title}</Text>
		</Pressable>
	);
}