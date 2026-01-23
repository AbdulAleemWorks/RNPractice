import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreeen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
        id='RootNavigator'
        initialRouteName="TestingName"
        screenOptions={{headerShown : false}}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="TestingName" component={AddExpenseScreen} />
    </Stack.Navigator>
  );
}