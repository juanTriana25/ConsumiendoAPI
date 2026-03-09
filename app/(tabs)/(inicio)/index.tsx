import { useRouter } from 'expo-router'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'

export default function Index() {
  const router= useRouter();
  return (
    <View style={styles.primerView}>
      <Text style={styles.titulo}>SUPERHEROAPI</Text>
      <Text>Creado por:</Text>

      <TouchableOpacity onPress={() => router.push("/(tabs)/(inicio)/manuel-info")}>
        <Text style={styles.nombres}>Manuel Muñoz Rubio</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/juan-info")}>
        <Text style={styles.nombres}>Juan Pablo Triana</Text>
      </TouchableOpacity>

      <Text style = {styles.h3}>Profesor:</Text>
      <Text style={styles.nombres}>Simón Gaviria</Text>
      <Text style = {styles.h3}>Materia:</Text>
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
    marginBottom: 1,
    fontWeight: 'bold'
  },
  año: {
    fontSize: 40,
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: 20,
  },

  h3: {
    marginTop: 60,
  }
})