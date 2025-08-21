import { Image } from 'expo-image';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../components/button';
import Input from '../components/input';

export default function Index() {
  const [nomeFilme, setNomeFilme] = useState("");
  const [filmeData, setFilmeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const buscarFilme = async () => {
    if (!nomeFilme) {
      setError("Por favor, digite o nome de um filme.");
      setFilmeData(null);
      return;
    }

    setLoading(true);
    setError(null);
    setFilmeData(null);

    const apiKey = '39f0cbbd';
    const apiUrl = `https://www.omdbapi.com/?t=${nomeFilme}&apikey=${apiKey}`;

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('Erro ao carregar os dados.');
      }

      const data = await response.json();
      
      if (data.Response === 'False') {
        throw new Error(data.Error);
      }

      setFilmeData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {        console.log(filmeData);
    if (loading) {
      return <Text style={styles.text}>Carregando...</Text>;
    }

    if (error) {
      return <Text style={styles.text}>Erro: {error}</Text>;
    }

    if (filmeData) {
      return (
        <View style={styles.filmeContainer}>
          { filmeData.Poster && (
              <Image 
                source={{ uri: filmeData.Poster }} 
                style={styles.poster} 
              />
          )}
          <Text style={styles.title}>{filmeData.Title}</Text>
          <Text style={styles.text}>Ano: {filmeData.Year}</Text>
          <Text style={styles.text}>Gênero: {filmeData.Genre}</Text>
          <Text style={styles.text}>Diretor: {filmeData.Director}</Text>
          <Text style={styles.text}>Atores: {filmeData.Actors}</Text>
          <Text style={styles.plot}>{filmeData.Plot}</Text>
        </View>
      );
    }
    
    return null;
  };

  return (
    <ScrollView contentContainerStyle={styles.containerScroll}>
      <View style={styles.container}>
        <Text style={styles.titlePage}>Busca de Filmes</Text>
      
        <Input 
          placeholder={'Digite o nome do filme...'}
          keyboardType={'default'}
          onChangeText={setNomeFilme} 
          value={nomeFilme}
        />

        <Button label={'Buscar'} onPress={buscarFilme}/>
        
        {renderContent()}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerScroll: {
    backgroundColor: 'rgba(17, 24, 39, 1)',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: 'rgba(17, 24, 39, 1)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  filmeContainer: {
    marginTop: 20,
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  titlePage: {
    fontSize: 44,
    fontWeight: 'bold',
    color: 'rgba(45, 212, 191, 1)',
    marginBottom: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
    textAlign: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff',
    textAlign: 'center',
  },
  plot: {
    marginTop: 15,
    fontStyle: 'italic',
    color: '#ccc',
    textAlign: 'center',
  },
  poster: {
    borderRadius: 12,
    width: 200,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
});