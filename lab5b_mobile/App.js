import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList } from 'react-native';

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeTitle}>
        A premium online store for sporters and their stylish choice
      </Text>
      <View style={styles.homeImageWrapper}>
        <Image
          style={styles.homeImage}
          source={{ uri: "https://api.xedap.vn/products/Max%20bike/rally-1-orange-25.jpg" }}
        />
      </View>
      <Text style={styles.homeSubtitle}>
        POWER BIKE SHOP
      </Text>
      <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('BikeList')}>
        <Text style={styles.primaryButtonText}>GET STARTED</Text>
      </TouchableOpacity>
    </View>
  );
}

function BikeListScreen({ navigation }) {
  const data = [
    { id: 1, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-orange-25.jpg", name: "Bike1", price: "10000" },
    { id: 2, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-green-25.jpg", name: "Bike2", price: "20000" },
    { id: 3, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-orange-25.jpg", name: "Bike3", price: "30000" },
    { id: 4, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-green-25.jpg", name: "Bike4", price: "40000" },
    { id: 5, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-orange-25.jpg", name: "Bike5", price: "50000" },
    { id: 6, imgurl: "https://api.xedap.vn/products/Max%20bike/rally-1-green-25.jpg", name: "Bike6", price: "60000" },
  ];

  return (
    <View style={styles.listContainer}>
      <Text style={styles.listTitle}>The world’s Best Bikes</Text>

      <View style={styles.filterContainer}>
        {["All", "Mountain", "Road"].map((filter) => (
          <TouchableOpacity key={filter} style={styles.filterButton}>
            <Text style={styles.filterButtonText}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bikeCard}
            onPress={() => navigation.navigate('BikeDetail', { bike: item })}
          >
            <View style={styles.bikeImageWrapper}>
              <Image style={styles.bikeImage} source={{ uri: item.imgurl }} />
            </View>
            <Text style={styles.bikeName}>{item.name}</Text>
            <Text style={styles.bikePrice}>${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function BikeDetailScreen({ route, navigation }) {
  const { bike } = route.params;

  return (
    <View style={styles.detailContainer}>
      <View style={styles.detailImageWrapper}>
        <Image style={styles.detailImage} source={{ uri: bike.imgurl }} />
      </View>
      <Text style={styles.detailName}>{bike.name}</Text>
      <Text style={styles.detailPrice}>${bike.price}</Text>
      <TouchableOpacity style={styles.primaryButton} onPress={() => alert('Added to cart')}>
        <Text style={styles.primaryButtonText}>Add to cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BikeList" component={BikeListScreen} />
        <Stack.Screen name="BikeDetail" component={BikeDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#fdf6f0',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  homeTitle: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  homeImageWrapper: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 20,
  },
  homeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  homeSubtitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e63946',
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#e63946',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
    textAlign: 'center',
  },

  listContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#e63946',
    marginBottom: 10,
    textAlign: 'left',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: '#e63946',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  filterButtonText: {
    color: '#e63946',
    fontWeight: '600',
    fontSize: 14,
  },
  bikeCard: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1c0c7',
    padding: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  bikeImageWrapper: {
    width: 120,
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  bikeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bikeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  bikePrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#e63946',
  },

  detailContainer: {
    flex: 1,
    backgroundColor: '#fdf6f0',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  detailImageWrapper: {
    width: 320,
    height: 320,
    borderRadius: 30,
    backgroundColor: '#fff',
    overflow: 'hidden',
    elevation: 7,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    marginBottom: 30,
  },
  detailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  detailName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  detailPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e63946',
    marginBottom: 30,
  },
});
