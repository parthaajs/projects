import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import SessionScreen from './screens/SessionScreen';
import ScrapbookScreen from './screens/ScrapbookScreen';
import StoryScreen from './screens/StoryScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AppTheme: Theme = {
	...DefaultTheme,
	colors: {
		...DefaultTheme.colors,
		background: '#ffffff',
	},
};

function Tabs() {
	return (
		<Tab.Navigator>
			<Tab.Screen name="Home" component={HomeScreen} />
			<Tab.Screen name="Session" component={SessionScreen} />
			<Tab.Screen name="Scrapbook" component={ScrapbookScreen} />
			<Tab.Screen name="Settings" component={SettingsScreen} />
		</Tab.Navigator>
	);
}

export default function RootNavigation() {
	return (
		<NavigationContainer theme={AppTheme}>
			<Stack.Navigator>
				<Stack.Screen name="Root" component={Tabs} options={{ headerShown: false }} />
				<Stack.Screen name="Story" component={StoryScreen} />
			</Stack.Navigator>
		</NavigationContainer>
	);
}