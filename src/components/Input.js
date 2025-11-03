import React from 'react';
import { StyleSheet } from 'react-native';
import { TextInput } from 'react-native-paper';

const Header = ({ style, keyboardType, ...props }) => {
  return (
      <TextInput 
        {...props}
        style={[styles.input, style]} 
        keyboardType={keyboardType || 'decimal-pad'}
      />)
    ;
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#FFF',
    marginBottom: 8,
  },
});

export default Header;