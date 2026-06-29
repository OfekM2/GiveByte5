import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function CategoryPickerModal({ visible, onClose, categories, selectedCategory, onSelect }) {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.white }]}>
          <View style={[styles.header, { borderColor: colors.inputBorder }]}>
            <Text style={[styles.title, { color: colors.textDark }]}>Select Category</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={[styles.doneButton, { color: colors.primary }]}>Done</Text>
            </TouchableOpacity>
          </View>
          <ScrollView>
            {categories.map(cat => (
              <TouchableOpacity 
                key={cat} 
                style={[styles.item, { borderColor: colors.inputBorder }]}
                onPress={() => {
                  onSelect(cat);
                  onClose();
                }}
              >
                <Text 
                  style={[
                    styles.itemText, 
                    { 
                      color: selectedCategory === cat ? colors.primary : colors.textDark,
                      fontWeight: selectedCategory === cat ? 'bold' : 'normal'
                    }
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1, 
    justifyContent: 'flex-end', 
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContent: {
    borderTopLeftRadius: 16, 
    borderTopRightRadius: 16, 
    maxHeight: '50%'
  },
  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 16, 
    borderBottomWidth: 1
  },
  title: {
    fontSize: 18, 
    fontWeight: 'bold'
  },
  doneButton: {
    fontSize: 16, 
    fontWeight: 'bold'
  },
  item: {
    padding: 16, 
    borderBottomWidth: 1
  },
  itemText: {
    fontSize: 16
  }
});
