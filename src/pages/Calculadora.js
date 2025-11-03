import React, { useState, useEffect } from 'react';
import { 
View, 
Text, 
TextInput, 
Button, 
Alert, 
StyleSheet,
Keyboard,
Platform
} from 'react-native';
import { Appbar } from 'react-native-paper';

export default function App() {
const [etanol, setEtanol] = useState('');
const [gasolina, setGasolina] = useState('');
const [resultado, setResultado] = useState('');
const [inputFocused, setInputFocused] = useState(false);

useEffect(() => {
  const showKeyboardTimer = setTimeout(() => {
    if (Platform.OS !== 'web') {
      Keyboard.dismiss();
      setTimeout(() => {
        setInputFocused(true);
      }, 100);
    }
  }, 500);

  return () => clearTimeout(showKeyboardTimer);
}, []);

const handleSubmit = () => {
  Keyboard.dismiss();
  
  const etanolNum = parseFloat(etanol.replace(',', '.'));
  const gasolinaNum = parseFloat(gasolina.replace(',', '.'));

  if (!etanol || !gasolina || isNaN(etanolNum) || isNaN(gasolinaNum) || etanolNum <= 0 || gasolinaNum <= 0) {
    Alert.alert('Erro', 'Por favor, insira valores válidos para ambos os combustíveis.');
    return;
  }

  const percentual = (etanolNum / gasolinaNum) * 100;

  let mensagem = '';
  if (percentual <= 70) {
    mensagem = 'É mais econômico usar etanol.';
  } else {
    mensagem = 'É mais econômico usar gasolina.';
  }
  
  setResultado(mensagem);
  Alert.alert('Recomendação', mensagem);
};

return (
  <View style={styles.mainContainer}>
    <Appbar.Header>
      <Appbar.Content title="Calculadora de Combustível" />
    </Appbar.Header>

    <View style={styles.container}>
      <Text style={styles.title}>Compare os preços e economize!</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço do Etanol:</Text>
        <TextInput
          style={styles.input}
          value={etanol}
          onChangeText={setEtanol}
          keyboardType="numeric" // Garante o teclado numérico
          placeholder="Ex: 3.49"
          placeholderTextColor="#999"
          autoFocus={inputFocused}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Preço da Gasolina:</Text>
        <TextInput
          style={styles.input}
          value={gasolina}
          onChangeText={setGasolina}
          keyboardType="numeric" // Garante o teclado numérico
          placeholder="Ex: 4.89"
          placeholderTextColor="#999"
        />
      </View>

      <Button 
        title="CALCULAR" 
        onPress={handleSubmit} 
        color="#2196F3"
      />
      
      {resultado ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{resultado}</Text>
        </View>
      ) : null}
    </View>
  </View>
);
}

const styles = StyleSheet.create({
mainContainer: {
  flex: 1,
  backgroundColor: '#f5f5f5',
},
container: {
  flex: 1,
  padding: 20,
  justifyContent: 'center',
},
title: {
  fontSize: 22,
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: 30,
  color: '#333',
},
inputContainer: {
  marginBottom: 20,
},
label: {
  fontSize: 16,
  marginBottom: 8,
  fontWeight: '500',
  color: '#333',
},
input: {
  borderWidth: 1,
  borderColor: '#ccc',
  padding: 12,
  borderRadius: 4,
  backgroundColor: '#fff',
  fontSize: 16,
},
resultContainer: {
  marginTop: 20,
  padding: 15,
  backgroundColor: '#e3f2fd',
  borderRadius: 8,
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#bbdefb',
},
resultText: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#0d47a1',
}
});