import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, alert, TextInput,TouchableOpacity,View } from 'react-native';
import React, { useState } from 'react';

export default function App() {

const [valor1, setValor1] = useState(0);
const [valor2, setValor2] = useState(0);
const [resultado, setResultado] = useState(0);

function somar()  
{
  if(valor1 == '' || valor2 == '') {
    Alert.alert('Por favor, preencha ambos os campos.');
    return;
  }

  let soma= Number.parseFloat(valor1.replace(',', '.')) + 
            Number.parseFloat(valor2.replace(',', '.'));
  setResultado(soma);
}

  return (
    <View style={styles.container}>
      
      <Text style={styles.titulo}>Meu primeiro app</Text>
      <Text style={styles.labelCampo}>Digite o primeiro valor:</Text>
      <TextInput style={styles.caixaTexto}
                 keyboardType='decimal-pad'
                 onChangeText={(text)=> setValor1(text)}
      />
      <Text style={styles.labelCampo}>Digite o segundo valor:</Text>
      <TextInput style={styles.caixaTexto}
                 keyboardType='decimal-pad'
                 onChangeText={(text)=> setValor2(text)}
      />

      <TouchableOpacity style={styles.botaoSoma} 
        onPress={()=> somar()}>
        <Text style={styles.textoBotao}>Somar</Text>
      </TouchableOpacity>

      <Text>{resultado}</Text>

      <StatusBar style="auto" />
    </View> 
  );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6fc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 32,
    borderColor: "#4a90e2",
    borderWidth: 2,
    padding: 10,
    marginBottom: 30,
    color: "#4a90e2",
    borderRadius: 10,
    backgroundColor: '#eaf1fb',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  caixaTexto: {
    fontSize: 20,
    backgroundColor: "#e0f7e9",
    borderColor: "#b2d8c7",
    borderWidth: 2,
    width: "80%",
    borderRadius: 15,
    padding: 12,
    marginBottom: 18,
    color: '#333',
  },
  labelCampo: {
    fontSize: 18,
    color: '#4a90e2',
    marginBottom: 6,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginLeft: '10%',
  },
  botaoSoma:{
    width: "60%",
    backgroundColor: "#4a90e2",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 25,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  textoBotao:{
    fontSize: 20,
    color: "#fff",
    textAlign: 'center',
  }

});
