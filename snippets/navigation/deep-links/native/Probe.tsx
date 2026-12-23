import { Text } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Linking from 'expo-linking';

// Prints what expo-linking checks to decide whether it is running in Expo Go,
// and the URLs it builds.
console.log(`executionEnvironment: ${Constants.executionEnvironment}; StoreClient constant: ${ExecutionEnvironment.StoreClient}; appOwnership: ${Constants.appOwnership}`);
console.log(`hostUri: ${Constants.expoConfig?.hostUri}; scheme in config: ${Constants.expoConfig?.scheme}`);
console.log(`createURL('/'): ${Linking.createURL('/')}`);
console.log(`createURL('post/42'): ${Linking.createURL('post/42')}`);
export default function App() { return <Text style={{ padding: 60 }}>probe</Text>; }
