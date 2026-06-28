import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { createRegisterStyles } from './RegisterScreen.styles';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import { register } from '../../services/api';
import {
  validateEmail,
  validatePassword,
  validatePhone,
} from '../../utils/registerValidations';

/**
 * Registration screen – customer-only registration.
 * Mirrors the web RegisterPage but removes the customer/business-owner toggle.
 */
export default function RegisterScreen({ navigation }) {
  const { colors } = useTheme();
  const registerStyles = createRegisterStyles(colors);

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    name: '',
    phoneNumber: '',
    email: '',
    addressX: '',
    addressY: '',
    image: '',
    role: 'customer',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // --- helpers -----------------------------------------------------------

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (errorMessage) setErrorMessage('');
  };

  // --- validation --------------------------------------------------------

  const validateForm = () => {
    const errors = {};

    if (!formData.username.trim()) errors.username = 'field is required';
    if (!formData.name.trim()) errors.name = 'field is required';

    const emailErr = validateEmail(formData.email);
    if (emailErr) errors.email = emailErr;

    const passErr = validatePassword(formData.password);
    if (passErr) errors.password = passErr;

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    const phoneErr = validatePhone(formData.phoneNumber);
    if (phoneErr) errors.phoneNumber = phoneErr;

    if (formData.addressX === '' || formData.addressY === '') {
      errors.address = 'field is required';
    }

    if (!formData.image) errors.image = 'profile picture is required';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // --- submit ------------------------------------------------------------

  const handleRegister = async () => {
    setErrorMessage('');

    if (!validateForm()) {
      setErrorMessage('Please fix the errors in the form before submitting.');
      return;
    }

    setLoading(true);
    try {
      await register({
        username: formData.username.trim(),
        password: formData.password,
        name: formData.name.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        email: formData.email.trim(),
        address: {
          x: Number(formData.addressX),
          y: Number(formData.addressY),
        },
        image: formData.image,
        role: formData.role,
      });

      // Registration succeeded – navigate to Login
      navigation.replace('Login');
    } catch (err) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // --- image picker using expo-image-picker -------------------------------

  const pickImage = async () => {
    // Request permission to access the media library
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      setErrorMessage('Permission to access the photo library is required to choose a profile picture.');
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
      // Build a full data URI from the base64 result
      const mimeType = asset.mimeType || 'image/jpeg';
      const base64Image = `data:${mimeType};base64,${asset.base64}`;
      handleFieldChange('image', base64Image);
    }
  };

  // --- render ------------------------------------------------------------

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      {/* Header */}
      <View style={registerStyles.header}>
        <Image
          source={require('../../assets/images/logo_cyan.png')}
          style={registerStyles.logo}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={registerStyles.switchPageBtn}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={registerStyles.switchPageText}>
            Already have an account?
          </Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable form */}
      <ScrollView
        style={registerStyles.container}
        contentContainerStyle={registerStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={registerStyles.title}>Create Account</Text>

        {/* Role Toggle */}
        <View style={registerStyles.roleToggleContainer}>
          <TouchableOpacity
            style={[
              registerStyles.roleToggleButton,
              formData.role === 'customer' && registerStyles.roleToggleActive,
            ]}
            onPress={() => handleFieldChange('role', 'customer')}
          >
            <Text
              style={[
                registerStyles.roleToggleText,
                formData.role === 'customer' && registerStyles.roleToggleTextActive,
              ]}
            >
              Customer
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              registerStyles.roleToggleButton,
              formData.role === 'owner' && registerStyles.roleToggleActive,
            ]}
            onPress={() => handleFieldChange('role', 'owner')}
          >
            <Text
              style={[
                registerStyles.roleToggleText,
                formData.role === 'owner' && registerStyles.roleToggleTextActive,
              ]}
            >
              Business Owner
            </Text>
          </TouchableOpacity>
        </View>

        {!!errorMessage && (
          <Text style={registerStyles.errorText}>{errorMessage}</Text>
        )}

        <FormInput
          label="Username"
          value={formData.username}
          onChangeText={(v) => handleFieldChange('username', v)}
          placeholder="Enter your username"
          autoCapitalize="none"
        />
        {!!fieldErrors.username && (
          <Text style={registerStyles.fieldErrorText}>
            {fieldErrors.username}
          </Text>
        )}

        <FormInput
          label="Password"
          value={formData.password}
          onChangeText={(v) => handleFieldChange('password', v)}
          placeholder="Enter your password"
          secureTextEntry
          autoCapitalize="none"
        />
        {!!fieldErrors.password && (
          <Text style={registerStyles.fieldErrorText}>
            {fieldErrors.password}
          </Text>
        )}

        <FormInput
          label="Confirm Password"
          value={formData.confirmPassword}
          onChangeText={(v) => handleFieldChange('confirmPassword', v)}
          placeholder="Confirm your password"
          secureTextEntry
          autoCapitalize="none"
        />
        {!!fieldErrors.confirmPassword && (
          <Text style={registerStyles.fieldErrorText}>
            {fieldErrors.confirmPassword}
          </Text>
        )}

        <FormInput
          label="Full Name"
          value={formData.name}
          onChangeText={(v) => handleFieldChange('name', v)}
          placeholder="Enter your full name"
        />
        {!!fieldErrors.name && (
          <Text style={registerStyles.fieldErrorText}>{fieldErrors.name}</Text>
        )}

        <FormInput
          label="Phone Number"
          value={formData.phoneNumber}
          onChangeText={(v) => handleFieldChange('phoneNumber', v)}
          placeholder="05XXXXXXXX"
          autoCapitalize="none"
          keyboardType="phone-pad"
        />
        {!!fieldErrors.phoneNumber && (
          <Text style={registerStyles.fieldErrorText}>
            {fieldErrors.phoneNumber}
          </Text>
        )}

        <FormInput
          label="Email"
          value={formData.email}
          onChangeText={(v) => handleFieldChange('email', v)}
          placeholder="your@email.com"
          autoCapitalize="none"
        />
        {!!fieldErrors.email && (
          <Text style={registerStyles.fieldErrorText}>{fieldErrors.email}</Text>
        )}

        {/* Address coordinates */}
        <View style={registerStyles.coordinateRow}>
          <View style={registerStyles.coordinateField}>
            <FormInput
              label="Address X"
              value={formData.addressX}
              onChangeText={(v) => handleFieldChange('addressX', v)}
              placeholder="X coordinate"
              autoCapitalize="none"
              keyboardType="numeric"
            />
          </View>
          <View style={registerStyles.coordinateField}>
            <FormInput
              label="Address Y"
              value={formData.addressY}
              onChangeText={(v) => handleFieldChange('addressY', v)}
              placeholder="Y coordinate"
              autoCapitalize="none"
              keyboardType="numeric"
            />
          </View>
        </View>
        {!!fieldErrors.address && (
          <Text style={registerStyles.fieldErrorText}>
            {fieldErrors.address}
          </Text>
        )}

        {/* Image picker */}
        <View style={registerStyles.imagePickerContainer}>
          <Text style={registerStyles.imagePickerLabel}>Profile Picture</Text>
          <TouchableOpacity
            style={registerStyles.imagePickerButton}
            onPress={pickImage}
          >
            <Text style={registerStyles.imagePickerButtonText}>
              {formData.image ? 'Change Image' : 'Choose Image'}
            </Text>
          </TouchableOpacity>
          {!!fieldErrors.image && (
            <Text style={[registerStyles.fieldErrorText, { marginTop: 4 }]}>
              {fieldErrors.image}
            </Text>
          )}
          {!!formData.image && (
            <View style={registerStyles.imagePreviewContainer}>
              <Image
                source={{ uri: formData.image }}
                style={registerStyles.imagePreview}
              />
            </View>
          )}
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={{ marginTop: 20 }}
          />
        ) : (
          <PrimaryButton title="Register" onPress={handleRegister} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
