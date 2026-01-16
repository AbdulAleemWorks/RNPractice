import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppText from '../components/Apptext'

const HomeScreen = () => {
  return (
    <SafeAreaProvider>
      <ScrollView style={styles.container}>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <TextInput style={{ color: '#000' }} placeholder='Search Here' placeholderTextColor={'#000'}/>
        </View>

        {/* Location */}
        <View style={styles.locationBox}>
          <AppText style={styles.locationTitle}>Location</AppText>
          <AppText style={styles.locationText}>Gali no 3, Sector I-10/3, Islamabad</AppText>
        </View>

        {/* Banner Cards (Horizontal Scroll) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {bannerData.map((item, index) => (
            <TouchableOpacity key={index} style={styles.bannerCard}>
              <Image source={{ uri: item.image }} style={styles.bannerImage} />
              <AppText style={styles.bannerText}>{item.text}</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Categories (Horizontal Scroll) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
          {categories.map((item, index) => (
            <TouchableOpacity key={index} style={styles.categoryCard}>
              <Image source={{ uri: item.image }} style={styles.categoryImage} />
              <AppText style={styles.categoryText}>{item.title}</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Flash Sale */}
        <View style={styles.sectionHeader}>
          <AppText style={styles.sectionTitle}>Flash Sale</AppText>
          <AppText style={styles.sectionRight}>20 items left</AppText>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {flashSale.map((item, index) => (
            <TouchableOpacity key={index} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <AppText style={styles.productName}>{item.name}</AppText>
              <AppText style={styles.price}>PKR 800</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recommended for you */}
        <View style={styles.sectionHeader}>
          <AppText style={styles.sectionTitle}>Recommended For You!</AppText>
          <AppText style={styles.sectionRight}>100 items left</AppText>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {flashSale.map((item, index) => (
            <TouchableOpacity key={index} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <AppText style={styles.productName}>{item.name}</AppText>
              <AppText style={styles.price}>PKR 800</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Flash Sale */}
        <View style={styles.sectionHeader}>
          <AppText style={styles.sectionTitle}>Hot Items</AppText>
          <AppText style={styles.sectionRight}>11 items left</AppText>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {flashSale.map((item, index) => (
            <TouchableOpacity key={index} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <AppText style={styles.productName}>{item.name}</AppText>
              <AppText style={styles.price}>PKR 800</AppText>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </ScrollView>
    </SafeAreaProvider>

  );
};

const bannerData = [
  {
    text: '70% OFF\nSpecial Deal',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    text: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
  },
];

const categories = [
  {
    title: 'Beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9',
  },
  {
    title: 'Fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b',
  },
  {
    title: 'Appliances',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=2105&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Party',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176',
  },
];

const flashSale = [
  {
    name: 'Headphones',
    image: 'https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=1626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Clock',
    image: 'https://images.unsplash.com/photo-1509223197845-458d87318791',
  },
  {
    name: 'PS5',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db',
  },
  {
    name: 'Airpods',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=2189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'XBOX',
    image: 'https://images.unsplash.com/photo-1612801799890-4ba4760b6590?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Meta Glasses',
    image: 'https://images.unsplash.com/photo-1418147396505-c57fac80c7f6?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

const styles = StyleSheet.create({
  container: {
    marginTop:50,
    flex: 1,
    backgroundColor: '#FFF6D5',
  },

  searchBar: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 12,
    borderRadius: 8,
  },

  locationBox: {
    borderRadius:5,
    backgroundColor:'#f7bb5b',
    borderBlockColor:'#0000002d',
    borderWidth: 1,
    marginHorizontal: 15,
    marginBottom: 10,
  },

  locationTitle: {
    fontWeight: 'bold',
    marginLeft:5
  },

  locationText: {
    color: '#555',
    marginLeft:5
  },

  bannerCard: {
    width: 260,
    height: 150,
    marginLeft: 15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#FFD966',
  },

  bannerImage: {
    width: '100%',
    height: '100%',
  },

  bannerText: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    color: '#fff',
    fontWeight: 'bold',
  },

  categoryRow: {
    marginVertical: 15,
  },

  categoryCard: {
    width: 90,
    alignItems: 'center',
    marginLeft: 15,
  },

  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth:1,
    borderColor:'#0000002f'
  },

  categoryText: {
    marginTop: 5,
    fontSize: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 10,
  },

  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  sectionRight: {
    color: 'orange',
  },

  productCard: {
    width: 140,
    marginLeft: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
  },

  productImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
  },

  productName: {
    marginTop: 5,
  },

  price: {
    color: 'orange',
    fontWeight: 'bold',
  },
});


export default HomeScreen;
