import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../constants/typography';

export default function CartFooter({ totals, isCheckingOut, onCheckout }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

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
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.checkoutText}>Checkout • ₪{totalPrice.toFixed(2)}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.inputBackground,
    backgroundColor: colors.white,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: FontSizes.body,
    color: colors.textSecondary,
  },
  totalRow: {
    marginTop: 8,
    marginBottom: 20,
  },
  totalText: {
    fontSize: FontSizes.large,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonDisabled: {
    backgroundColor: colors.placeholder,
  },
  checkoutText: {
    color: colors.white,
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
  },
});
