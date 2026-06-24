import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { FontSizes, FontWeights } from '../constants/typography';

export default function CartFooter({ totals, isCheckingOut, onCheckout }) {
  const { itemsSubtotal, totalDeliveryFee, totalPrice } = totals;

  return (
    <View style={styles.footer}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>Subtotal</Text>
        <Text style={styles.summaryText}>₪{itemsSubtotal.toFixed(2)}</Text>
      </View>
      {totalDeliveryFee > 0 && (
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Delivery Fee</Text>
          <Text style={styles.summaryText}>₪{totalDeliveryFee.toFixed(2)}</Text>
        </View>
      )}
      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalText}>₪{totalPrice.toFixed(2)}</Text>
      </View>
      
      <TouchableOpacity 
        style={[styles.checkoutButton, isCheckingOut && styles.checkoutButtonDisabled]} 
        onPress={onCheckout}
        disabled={isCheckingOut}
      >
        {isCheckingOut ? (
          <ActivityIndicator color={Colors.white} />
        ) : (
          <Text style={styles.checkoutText}>Checkout • ₪{totalPrice.toFixed(2)}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.inputBackground,
    backgroundColor: Colors.white,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: FontSizes.body,
    color: Colors.textSecondary,
  },
  totalRow: {
    marginTop: 8,
    marginBottom: 20,
  },
  totalText: {
    fontSize: FontSizes.large,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonDisabled: {
    backgroundColor: Colors.placeholder,
  },
  checkoutText: {
    color: Colors.white,
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
  },
});
