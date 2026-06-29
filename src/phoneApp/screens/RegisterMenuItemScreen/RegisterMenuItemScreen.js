import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { createStyles } from './RegisterMenuItemScreen.styles';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import CategoryPickerModal from '../../components/CategoryPickerModal';
import { createProduct, updateProduct } from '../../services/api';

const availableCategories = ['Main', 'Appetizer', 'Dessert', 'Drink', 'Special'];

export default function RegisterMenuItemScreen({ route, navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const { restaurantId, product } = route.params;
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    name: product?.name || '',
    type: product?.type || '',
    price: product?.price?.toString() || '',
    description: product?.description || '',
    image: product?.image || '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) setFieldErrors(prev => ({ ...prev, [field]: '' }));
    if (errorMessage) setErrorMessage('');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.type.trim()) errors.type = 'Type is required';
    if (!formData.price) errors.price = 'Price is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.image) errors.image = 'Image is required';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      setErrorMessage('Please fix the errors in the form before submitting.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        type: formData.type.trim(),
        price: Number(formData.price),
        description: formData.description.trim(),
        image: formData.image,
      };

      if (isEditing) {
        await updateProduct(restaurantId, product.id, payload);
      } else {
        await createProduct(restaurantId, payload);
      }
      
      navigation.goBack();
    } catch (err) {
      setErrorMessage(err.message || 'Operation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      setErrorMessage('Permission to access photo library is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const mimeType = asset.mimeType || 'image/jpeg';
      const base64Image = `data:${mimeType};base64,${asset.base64}`;
      handleFieldChange('image', base64Image);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditing ? 'Edit Item' : 'Add Item'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

        <FormInput
          label="Item Name"
          value={formData.name}
          onChangeText={v => handleFieldChange('name', v)}
          placeholder="e.g. Cheeseburger"
        />
        {!!fieldErrors.name && <Text style={styles.fieldErrorText}>{fieldErrors.name}</Text>}

        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Type/Category</Text>
          <TouchableOpacity 
            style={[styles.pickerWrapper, { paddingHorizontal: 16, height: 50, justifyContent: 'center' }]}
            onPress={() => setShowCategoryPicker(true)}
          >
            <Text style={{ color: formData.type ? colors.textDark : colors.placeholder, fontSize: 16 }}>
              {formData.type || 'Select a category'}
            </Text>
          </TouchableOpacity>
        </View>

        <CategoryPickerModal
          visible={showCategoryPicker}
          onClose={() => setShowCategoryPicker(false)}
          categories={availableCategories}
          selectedCategory={formData.type}
          onSelect={(cat) => handleFieldChange('type', cat)}
        />
        {!!fieldErrors.type && <Text style={styles.fieldErrorText}>{fieldErrors.type}</Text>}

        <FormInput
          label="Price (₪)"
          value={formData.price}
          onChangeText={v => handleFieldChange('price', v)}
          placeholder="e.g. 45"
          keyboardType="numeric"
        />
        {!!fieldErrors.price && <Text style={styles.fieldErrorText}>{fieldErrors.price}</Text>}

        <FormInput
          label="Description"
          value={formData.description}
          onChangeText={v => handleFieldChange('description', v)}
          placeholder="A brief description of the item"
        />
        {!!fieldErrors.description && <Text style={styles.fieldErrorText}>{fieldErrors.description}</Text>}

        <View style={styles.imagePickerContainer}>
          <Text style={styles.imagePickerLabel}>Item Image</Text>
          <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
            <Text style={styles.imagePickerButtonText}>{formData.image ? 'Change Image' : 'Choose Image'}</Text>
          </TouchableOpacity>
          {!!fieldErrors.image && <Text style={[styles.fieldErrorText, { marginTop: 4 }]}>{fieldErrors.image}</Text>}
          {!!formData.image && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: formData.image }} style={styles.imagePreview} />
            </View>
          )}
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20 }} />
        ) : (
          <PrimaryButton title={isEditing ? 'Save Changes' : 'Create Item'} onPress={handleSubmit} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
