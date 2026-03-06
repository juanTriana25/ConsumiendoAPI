import { View, StyleSheet, Text } from "react-native"

export default function SegundoTabComponent(){
  return(
    <View style={styles.viewPrincipal}>
      <Text>Este es el segundo tab</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  viewPrincipal: {
    flex: 1,
    paddingTop: 80
  }
})
