import {
  ImageBackground,
  StyleSheet,
  Image,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {deviceHeight, deviceWidth} from './Dimensions';
import Icon from 'react-native-vector-icons/Ionicons';
import Cards from './Cards';

export default function Home({ navigation }) {
  const [city, setCity] = useState('');
  const cities = [
    {name: 'New Delhi' , image: require('../assets/images/image3.jpg'),},
    {name: 'New York', image: require('../assets/images/image4.jpg'),},
    {name: 'Saharanpur', image: require('../assets/images/image5.jpg'),},
    {name: 'London', image: require('../assets/images/image6.jpg')},
    {name: 'Antarctica', image: require('../assets/images/image7.jpg'),},
  ];
  return (
    <View>
      <ImageBackground
        source={require('../assets/images/image2.jpg')}
        style={styles.bgimage}
      />
      <View style={styles.View}>
        <View style={styles.Viewcard}>
          <Icon name="menu" size={46} color="white" />
          <Image
            source={require('../assets/images/image9.jpg')}
            style={styles.image}
          />
        </View>

        <View style={styles.textView}>
          <Text style={styles.text}>Hello User</Text>
          <Text style={styles.searchText}>Search city by the name</Text>
          <View style={styles.InputView}>
            <TextInput
              value={city}
              onChangeText={val => setCity(val)}
              placeholder="Search City                                "
              placeholderTextColor="white"
              style={styles.Textinput}
            />
            <TouchableOpacity
              onPress={() => navigation.navigate('Details', {name: city})}>
              <Icon
                name="search"
                size={22}
                color="white"
                style={{padding: 10}}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.LocText}>My Locations</Text>
          <FlatList
            horizontal
            data={cities}
            renderItem={({item}) => (
              <Cards name={item.name} image={item.image} navigation={navigation} />
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  LocText: {
    color: 'white',
    fontSize: 25,
    paddingHorizontal: 10,
    marginTop: 100,
    marginBottom: 20,
  },
  textView: {
    paddingHorizontal: 20,
    marginTop: 100,
  },
  text: {
    fontSize: 40,
    color: 'white',
  },
  searchText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  Textinput: {
    paddingHorizontal: 10,
    color: 'white',
  },
  InputView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'white',
    marginTop: 10,
    paddingHorizontal: 5,
  },
  image: {
    height: 46,
    width: 46,
    borderRadius: 50,
  },
  Viewcard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: deviceWidth - 20,
  },
  bgimage: {
    height: deviceHeight,
    width: deviceWidth,
    opacity: 0.6,
    backgroundColor: 'black',
  },
  View: {
    position: 'absolute',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
});
