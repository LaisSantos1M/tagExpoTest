import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function TabLayout() {

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon:() => <Image style={s.iconTab} source={require('@/assets/icons8-casa.gif')}/>

        }}
      /> 
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          headerShown: false,
          tabBarIcon:() => <Image style={s.iconTab} source={require('@/assets/icons8-pesquisar.gif')}/>
        }}
      />
    </Tabs>
  );
}

const s = StyleSheet.create({
      iconTab:{
        width:30,
        height:30
      }
})
