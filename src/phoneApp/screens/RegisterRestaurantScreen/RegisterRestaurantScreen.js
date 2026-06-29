import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { createStyles } from './RegisterRestaurantScreen.styles';
import { Picker } from '@react-native-picker/picker';
import { styles } from './RegisterRestaurantScreen.styles';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import CategoryPickerModal from '../../components/CategoryPickerModal';
import { createRestaurant, updateRestaurant } from '../../services/api';

const availableCategories = ['Italian', 'Mexican', 'Sushi', 'Burger', 'Wine Bar', 'French', 'Indian', 'Chinese', 'Thai', 'Greek', 'Steakhouse', 'Seafood', 'Bakery & Cafe', 'Pizzeria', 'BBQ'];

export default function RegisterRestaurantScreen({ route, navigation }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const existingRestaurant = route.params?.restaurant;
  const isEditing = !!existingRestaurant;

  const [formData, setFormData] = useState({
    name: existingRestaurant?.name || '',
    category: existingRestaurant?.category || '',
    phoneNumber: existingRestaurant?.phoneNumber || '',
    description: existingRestaurant?.description || '',
    addressX: existingRestaurant?.address?.x?.toString() || '',
    addressY: existingRestaurant?.address?.y?.toString() || '',
    deliveryFee: existingRestaurant?.deliveryFee?.toString() || '',
    image: existingRestaurant?.image || '',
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
    if (!formData.category.trim()) errors.category = 'Category is required';
    if (!formData.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.addressX || !formData.addressY) errors.address = 'Coordinates are required';
    if (!formData.deliveryFee) errors.deliveryFee = 'Delivery fee is required';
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
        category: formData.category.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        description: formData.description.trim(),
        address: {
          x: Number(formData.addressX),
          y: Number(formData.addressY),
        },
        deliveryFee: Number(formData.deliveryFee),
        image: formData.image,
      };

      if (isEditing) {
        await updateRestaurant(existingRestaurant.id, payload);
      } else {
        await createRestaurant(payload);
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
      aspect: [16, 9],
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
        <Text style={styles.headerTitle}>{isEditing ? 'Edit Restaurant' : 'Add Restaurant'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {!!errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}

        <FormInput
          label="Restaurant Name"
          value={formData.name}
          onChangeText={v => handleFieldChange('name', v)}
          placeholder="e.g. Burger King"
        />
        {!!fieldErrors.name && <Text style={styles.fieldErrorText}>{fieldErrors.name}</Text>}

        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Category</Text>
          <TouchableOpacity 
            style={[styles.pickerWrapper, { paddingHorizontal: 16, height: 50, justifyContent: 'center' }]}
            onPress={() => setShowCategoryPicker(true)}
          >
            <Text style={{ color: formData.category ? colors.textDark : colors.placeholder, fontSize: 16 }}>
              {formData.category || 'Select a category'}
            </Text>
          </TouchableOpacity>
        </View>

        <CategoryPickerModal
          visible={showCategoryPicker}
          onClose={() => setShowCategoryPicker(false)}
          categories={availableCategories}
          selectedCategory={formData.category}
          onSelect={(cat) => handleFieldChange('category', cat)}
        />
        {!!fieldErrors.category && <Text style={styles.fieldErrorText}>{fieldErrors.category}</Text>}

        <FormInput
          label="Phone Number"
          value={formData.phoneNumber}
          onChangeText={v => handleFieldChange('phoneNumber', v)}
          placeholder="05XXXXXXXX"
          keyboardType="phone-pad"
        />
        {!!fieldErrors.phoneNumber && <Text style={styles.fieldErrorText}>{fieldErrors.phoneNumber}</Text>}

        <FormInput
          label="Description"
          value={formData.description}
          onChangeText={v => handleFieldChange('description', v)}
          placeholder="A brief description of your restaurant"
        />
        {!!fieldErrors.description && <Text style={styles.fieldErrorText}>{fieldErrors.description}</Text>}

        <View style={styles.coordinateRow}>
          <View style={styles.coordinateField}>
            <FormInput
              label="Location X"
              value={formData.addressX}
              onChangeText={v => handleFieldChange('addressX', v)}
              placeholder="X coord"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.coordinateField}>
            <FormInput
              label="Location Y"
              value={formData.addressY}
              onChangeText={v => handleFieldChange('addressY', v)}
              placeholder="Y coord"
              keyboardType="numeric"
            />
          </View>
        </View>
        {!!fieldErrors.address && <Text style={styles.fieldErrorText}>{fieldErrors.address}</Text>}

        <FormInput
          label="Delivery Fee (₪)"
          value={formData.deliveryFee}
          onChangeText={v => handleFieldChange('deliveryFee', v)}
          placeholder="e.g. 15"
          keyboardType="numeric"
        />
        {!!fieldErrors.deliveryFee && <Text style={styles.fieldErrorText}>{fieldErrors.deliveryFee}</Text>}

        <View style={styles.imagePickerContainer}>
          <Text style={styles.imagePickerLabel}>Cover Image</Text>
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
          <PrimaryButton title={isEditing ? 'Save Changes' : 'Create Restaurant'} onPress={handleSubmit} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
