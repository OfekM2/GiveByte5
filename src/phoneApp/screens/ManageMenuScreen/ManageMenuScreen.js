import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createStyles } from './ManageMenuScreen.styles';
import { fetchRestaurantProducts, deleteProduct } from '../../services/api';

export default function ManageMenuScreen({ route, navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { restaurantId, restaurantName } = route.params;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const data = await fetchRestaurantProducts(restaurantId);
      setProducts(data);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to load menu items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadMenu();
    });
    return unsubscribe;
  }, [navigation]);

  const handleDelete = (productId) => {
    Alert.alert('Delete Item', 'Are you sure you want to delete this menu item?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteProduct(restaurantId, productId);
            setProducts(prev => prev.filter(p => p.id !== productId));
          } catch (err) {
            Alert.alert('Error', err.message);
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.productCard}>
      <Image 
        source={item.image ? { uri: item.image } : require('../../assets/images/logo_cyan.png')} 
        style={styles.productImage} 
      />
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productType}>{item.type}</Text>
        <Text style={styles.productPrice}>₪{item.price}</Text>
      </View>
      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('RegisterMenuItem', { restaurantId, product: item })}
        >
          <Ionicons name="pencil" size={20} color={colors.textDark} />
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleDelete(item.id)}
        >
          <Ionicons name="trash" size={20} color="#ef4444" />
          <Text style={[styles.actionText, styles.actionTextDanger]}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{restaurantName} Menu</Text>
      </View>

      {loading ? (
        <View style={styles.centeredState}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : products.length === 0 ? (
        <View style={styles.centeredState}>
          <Ionicons name="fast-food-outline" size={48} color={colors.textSecondary} />
          <Text style={styles.stateText}>No items on the menu yet.</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}

      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={() => navigation.navigate('RegisterMenuItem', { restaurantId })}
      >
        <Ionicons name="add" size={32} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
