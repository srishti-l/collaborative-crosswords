import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EntryScreen from './screens/EntryScreen';
// import LoginScreen from './screens/LoginScreen';
import CreateAccountScreen from './screens/CreateAccount';
import OptionScreen from './screens/OptionScreen';
import CollaborateScreen from './screens/CollaborateScreen';
import CompeteScreen from './screens/CompeteScreen';
import GameScreen from './screens/GameScreen';
import AccountSettings from './screens/AccountSettings';
import FriendScreen from './screens/FriendScreen';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { userSlice } from './features/userSlice';
import { gameSlice } from './features/gameSlice';

const Stack = createNativeStackNavigator();

const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    game: gameSlice.reducer,
  },
});


export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Entry" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Entry" component={EntryScreen} />
          {/* <Stack.Screen name='Login' component={LoginScreen} /> */}
          <Stack.Screen name='CreateAccount' component={CreateAccountScreen} />
          <Stack.Screen name='Options' component={OptionScreen} />
          <Stack.Screen name='Collaborate' component={CollaborateScreen} />
          <Stack.Screen name='Compete' component={CompeteScreen} />
          <Stack.Screen name='Game' component={GameScreen} />
          <Stack.Screen name="AccountSettings" component={AccountSettings} />
          <Stack.Screen name="Friends" component={FriendScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
