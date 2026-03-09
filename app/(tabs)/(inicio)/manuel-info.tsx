import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Stack } from 'expo-router';

export default function ManuelInfo() {
  return (
    <View style={styles.headerBackground}>
      <Stack.Screen />
      <View />
      <View style={styles.content}>
        <Image
          source={{ uri: "https://st2.depositphotos.com/4140087/6162/i/950/depositphotos_61622559-stock-photo-bald-unshaven-black-man-in.jpg" }}
          style={styles.perfilImagen}
        />
        <Text style={styles.name}>Manuel Muñoz Rubio</Text>
        <Text style={styles.role}>DESARROLLADOR FRONTEND</Text>
        <View>
          <Text style={styles.name}>Sobre mí</Text>
          <Text style={styles.text}>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Deleniti modi expedita quia nulla! Adipisci, vitae accusantium excepturi corrupti voluptate accusamus ut veniam sed suscipit, assumenda illo, dignissimos ipsum distinctio dolorum.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    height: 120,
    backgroundColor: 'purple',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 40,
  },
  perfilImagen: {
    width: 220,
    height: 220,
    borderRadius: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: '#2d3436',
    marginTop: 15,
  },
  role: {
    fontSize: 16,
    color: 'purple',
    fontWeight: '600',
    marginBottom: 25,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: '#636e72',
    textAlign: 'justify',
  },
});