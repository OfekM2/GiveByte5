import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FontSizes, FontWeights } from '../constants/typography';

export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const itemId = item._id || item.id;
  return (
    <View style={styles.cartItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₪{(item.price * item.quantity).toFixed(2)}</Text>
      </View>
      <View style={styles.itemActions}>
        <View style={styles.quantityControl}>
          <TouchableOpacity 
            style={styles.qtyButton} 
            onPress={() => onDecrease(itemId)}
            disabled={item.quantity <= 1}
          >
            <Ionicons name="remove" size={16} color={item.quantity <= 1 ? colors.placeholder : colors.primary} />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity}</Text>
          <TouchableOpacity 
            style={styles.qtyButton} 
            onPress={() => onIncrease(itemId)}
          >
            <Ionicons name="add" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={styles.removeButton} 
          onPress={() => onRemove(itemId)}
        >
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBackground,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 15,
  },
  itemName: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: FontSizes.small,
    color: colors.textSecondary,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 15,
  },
  qtyButton: {
    padding: 4,
  },
  qtyText: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
    marginHorizontal: 12,
  },
  removeButton: {
    padding: 8,
  },
});
