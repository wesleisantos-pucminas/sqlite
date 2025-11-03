import { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { List, Text, FAB } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useIsFocused } from '@react-navigation/native';

import Header from '../components/Header';
import Container from '../components/Container';
import Body from '../components/Body';

import { getGastos } from '../services/GastosServiceDB';

const Gastos = () => {
  const [gastos, setGastos] = useState([]);

  useEffect(() => {
    console.log('Gastos - useEffect');
    getGastos().then((dados) => {
      setGastos(dados);
    });
  }, []);

  return <></>;
};

export default Gastos;
