import React, { useContext, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../../context/CartContext';
import { calculateCartTotals, processCheckout } from '../../utils/cartUtils';
import CartItem from '../../components/CartItem';
import CartFooter from '../../components/CartFooter';
import { createStyles } from './CartScreen.styles';

export default function CartScreen({ navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const totals = calculateCartTotals(cartItems);

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    setIsCheckingOut(true);
    try {
      await processCheckout(cartItems);
      Alert.alert("Success", "Thank you for your order!");
      clearCart();
      navigation.navigate('Home');
    } catch (error) {
      console.error("Checkout error:", error);
      Alert.alert("Error", error.message || "An error occurred while placing the order.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Order</Text>
        <TouchableOpacity style={styles.ordersButton} onPress={() => navigation.navigate('Orders')}>
          <Ionicons name="receipt-outline" size={24} color={colors.textDark} />
        </TouchableOpacity>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContent}>
          <Ionicons name="cart-outline" size={64} color={colors.placeholder} />
          <Text style={styles.title}>Cart is empty</Text>
          <Text style={styles.subtitle}>Add some items from a restaurant</Text>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => item._id || item.id || index.toString()}
            renderItem={({ item }) => (
              <CartItem 
                item={item} 
                onIncrease={(id) => updateQuantity(id, 1)}
                onDecrease={(id) => updateQuantity(id, -1)}
                onRemove={(id) => removeFromCart(id)}
              />
            )}
            contentContainerStyle={styles.listContent}
          />
          <CartFooter 
            totals={totals}
            isCheckingOut={isCheckingOut}
            onCheckout={handleCheckout}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

