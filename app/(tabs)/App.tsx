import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { FavoritesProvider } from './contexts/FavoritesContext';

const App: React.FC = () => (
  <FavoritesProvider>
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  </FavoritesProvider>
);

export default App;