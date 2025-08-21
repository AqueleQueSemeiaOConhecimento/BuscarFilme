import { StyleSheet, Text, View } from 'react-native';
import LinkCustom from '../components/linkCustom';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titlePage}>Me siga nas redes sociais</Text>

      <View style={styles.containerLinks}>
        <LinkCustom 
          label={"GitHub"} 
          url={"https://github.com/"}
          nameIcon={"github"}
        />

        <LinkCustom 
          label={"Instagram"} 
          url={"https://www.instagram.com/d3rr3tido/?next=%2F"}
          nameIcon={"instagram"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titlePage: {
    width: 320,
    fontSize: 36,
    fontWeight: 'bold',
    color: 'rgba(45, 212, 191, 1)',
    marginBottom: 20,
    textAlign: 'center',
  },
  containerLinks: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});
