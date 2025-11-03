import React, { useState } from 'react';
import { BottomNavigation, Text } from 'react-native-paper';


import Calculadora from './Calculadora';
//import Gastos from './Gastos';
import Abastecimento from './Abastecimento';

const Home = () => {
  const [index, setIndex] = useState(0);

  const routes = [
   // { key: 'gastos', title: 'Gastos', icon: 'cash' },
    { key: 'calculadora', title: 'Calculadora', icon: 'calculator' },
    { key: 'abastecimento', title: 'Abastecimento', icon: 'gas-station' },
  ];

  const renderScene = BottomNavigation.SceneMap({
    //gastos: Gastos,
    calculadora: Calculadora,
    abastecimento: Abastecimento,
  });

  return (
    
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
    
  );
};

export default Home;
