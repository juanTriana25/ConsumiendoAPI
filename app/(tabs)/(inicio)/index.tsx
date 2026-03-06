import { View, Text, StyleSheet } from 'react-native'

export default function Index() {
  return (
    <View style={styles.primerView}>
      <Text style={styles.titulo}>SUPERHEROAPI</Text>
      <Text>Creado por:</Text>
      <Text style={styles.nombres}>{`Manuel Muñoz\nJuan Pablo Triana`}</Text>
      <Text>Profesor:</Text>
      <Text style={styles.nombres}>Simón Gaviria</Text>
      <Text>Materia:</Text>
      <Text style={styles.nombres}>{`Programación de \nDispositivos Móviles`}</Text>
      <Text style={styles.año}>2026</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  primerView: {
    flex: 1,
    paddingTop: 160,
    alignItems: 'center',
  },
  titulo: {
    marginBottom: 60,
    fontSize: 40,
    fontStyle: 'italic',
    fontWeight: 'bold'
  },
  nombres: {
    textAlign: 'center',
    fontSize: 25,
    fontStyle: 'italic',
    marginTop: 5,
    marginBottom: 60,
    fontWeight: 'bold'
  },
  año: {
    fontSize: 40,
    fontStyle: 'italic',
    fontWeight: 'bold'
  }
})