import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../constants/typography';

/**
 * Horizontally scrollable category carousel.
 * Each category is a square card with an emoji and a label.
 * Uses FlatList for lazy rendering with many categories.
 */
export default function CategoryCarousel({ categories, onSelectCategory, selectedCategory }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const renderItem = ({ item }) => {
    const isSelected = item.name === selectedCategory;

    return (
      <TouchableOpacity
        style={styles.categoryItem}
        onPress={() => onSelectCategory?.(item.name)}
        activeOpacity={0.7}
      >
        <View style={[styles.emojiBox, isSelected && styles.emojiBoxSelected]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <Text style={[styles.label, isSelected && styles.labelSelected]} numberOfLines={1}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={categories}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
}

const createStyles = (colors) => StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    width: 80,
  },
  emojiBox: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: colors.searchBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  emojiBoxSelected: {
    backgroundColor: colors.primary,
  },
  emoji: {
    fontSize: 32,
  },
  label: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
    textAlign: 'center',
  },
  labelSelected: {
    color: colors.primary,
    fontWeight: FontWeights.bold,
  },
});
