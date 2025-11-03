import {StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView , SafeAreaProvider} from 'react-native-safe-area-context';


// or any files within the Snack

import Home from './src/pages/Home';
import Main from './src/navigations/Main';

const App = () => {
  return (
    <SafeAreaProvider>
    <NavigationContainer>
      <SafeAreaView
        style={styles.mainContainer}
        edges={['top', 'left', 'right', 'bottom']}>
        <Main />
      </SafeAreaView>
    </NavigationContainer>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default App;
