import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {deviceHeight, deviceWidth} from './Dimensions';

export default function Cards({name, image, navigation }) {
  return (
    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Details', {name})}>
      <ImageBackground
        source={image}
        style={styles.Cards}
        imageStyle={{borderRadius: 16, opacity: 0.7}}
      />
      <View style={styles.textview}>
        <Text style={styles.Text}>{name}</Text>
      </View>
      
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  Cards: {
    height: deviceHeight / 5,
    width: deviceWidth / 2 - 50,
  },
  button: {
    marginHorizontal: 10,
  },
  textview:{
    position:'absolute',
    height: '100%',
    width: '100%'
  },
  Text:{
    fontSize:22,
    width:'100%',
    height:'125%',
    textAlign: 'center',
    textAlignVertical:'center',
    color: '#DAF7A6'
  },
});
