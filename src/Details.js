import {StyleSheet, ImageBackground, View, Image, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import {deviceHeight, deviceWidth} from './Dimensions';
import Icon from 'react-native-vector-icons/Ionicons';
import {API_KEY} from './Constants';

export default function Details({route}) {
  const [data, setData] = useState(null);
  const {name} = route.params;
  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}`,
    )
      .then(res => res.json())
      .then(res => {
        console.log('API Data:', res); // Log API data to console
        setData(res); // Set the data to state
      })
      .catch(err => console.log(err));
  }, []);
  const Data = ({title, value})=> <View style={styles.details}>
  <Text style={styles.data}>{title}</Text>
  <Text style={styles.data}>{value}</Text>
</View>
  
  return (
    <View>
      <ImageBackground
        source={require('../assets/images/image1.jpg')}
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
        {data ? (
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              height: deviceHeight - 100,
            }}>
            <View style={styles.DataView}>
              <Text style={styles.CityView}>{name}</Text>
              <Text style={styles.Text}>{data.weather[0].main}</Text>
            </View>
            <Text style={styles.temp}>
              {(data['main']['temp'] - 273).toFixed(2)}&deg; C
            </Text>

            <Text style={styles.weather}>Weather Details</Text>
            <View style={{width: deviceWidth - 60}}>
              <Data value={data['wind']['speed']+ ' m/s'} title ={'Wind'}/>
              <Data value={data['main']['pressure']+ ' hPa'} title ={'Pressure'}/>
              <Data value={data['main']['humidity']+ ' %'} title ={'Humidity'}/>
              <Data value={data['visibility']+ ' meters'} title ={'Visibility'}/>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  DataView: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  Text: {
    fontSize: 22,
    color: 'white',
  },
  CityView: {
    color: 'white',
    fontSize: 40,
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
  temp: {
    color: '#FFFFFF',
    fontSize: 64,
  },
  weather:{
    color: 'white',
    fontSize: 22,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  data:{
    color :  '#9bbd1e',
    fontSize: 20
  },
});
